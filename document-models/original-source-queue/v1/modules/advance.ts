/**
 * The OriginalSourceQueue advance operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  ProceedNotInProgressError,
  ProceedStaleError,
  ProceedWithErrorIdTakenError,
  ProceedWithErrorNotInProgressError,
  ProceedWithErrorStaleError,
} from "../errors.js";

import { advance, currentTuple, isOnTuple } from "../machine.js";

export const ProceedExpectedCursorValueInput = ph.input(
  "ProceedExpectedCursorValueInput",
  {
    description:
      "One cursor's value in the tuple a caller expects the queue to be on.",
    fields: { cursor: ph.OID({ required: true }), value: ph.Unknown() },
  },
);

export const ProceedInput = ph.input("ProceedInput", {
  fields: {
    expected: ph.list(
      ph.ref(ProceedExpectedCursorValueInput, { required: true }),
      {
        description:
          "The tuple the caller worked on, as the For Every trigger handed it out\n(its cursors' ids and values). When given, the queue only moves if it is\nstill on exactly this tuple, so two runs that worked on one tuple cannot\neach move the queue and skip the next one between them.",
      },
    ),
  },
});

export const ProceedWithErrorExpectedCursorValueInput = ph.input(
  "ProceedWithErrorExpectedCursorValueInput",
  {
    description:
      "One cursor's value in the tuple a caller expects the queue to be on.",
    fields: { cursor: ph.OID({ required: true }), value: ph.Unknown() },
  },
);

export const ProceedWithErrorInput = ph.input("ProceedWithErrorInput", {
  fields: {
    id: ph.OID({ required: true }),
    message: ph.String({ required: true }),
    data: ph.Unknown(),
    expected: ph.list(
      ph.ref(ProceedWithErrorExpectedCursorValueInput, { required: true }),
      {
        description:
          "The tuple the caller worked on, as the For Every trigger handed it out\n(its cursors' ids and values). When given, the queue only moves if it is\nstill on exactly this tuple, so two runs that worked on one tuple cannot\neach move the queue and skip the next one between them.",
      },
    ),
  },
});

export const originalSourceQueueAdvance = originalSourceQueueModel.module(
  "advance",
  {
    description:
      "Turning the odometer. The deepest cursor moves first; when it overflows it resets and carries.",
    operations: (scopes) => ({
      proceed: scopes.global({
        description:
          "Advance one tuple. May park on an empty queue, or finish when the space is walked. With expected, only from that tuple.",
        input: ProceedInput,
        errors: {
          ProceedNotInProgressError: {
            code: "PROCEED_NOT_IN_PROGRESS",
            description:
              "Only a walk that is in progress can advance. A paused walk must be resumed and a finished one reset.",
          },
          ProceedStaleError: {
            code: "PROCEED_STALE",
            description:
              "The queue is no longer on the expected tuple: another caller already moved it, or it parked or finished. Nothing moves.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "IN_PROGRESS") {
            throw new ProceedNotInProgressError(
              `Only a walk in progress can advance; this queue is ${state.status}.`,
            );
          }
          // A caller that worked on a tuple moves the queue only from that tuple:
          // a second run on the same one must not step past the next.
          if (
            action.input.expected &&
            !isOnTuple(state, action.input.expected)
          ) {
            throw new ProceedStaleError(
              "The queue is no longer on the tuple this caller worked on; moving it again would skip the next one.",
            );
          }
          advance(state);
        },
      }),
      proceedWithError: scopes.global({
        description:
          "Record a failure against the current tuple and then advance. Equivalent to REPORT_ERROR followed by PROCEED, and the error is stamped before the move.",
        input: ProceedWithErrorInput,
        errors: {
          ProceedWithErrorNotInProgressError: {
            code: "PROCEED_WITH_ERROR_NOT_IN_PROGRESS",
            description:
              "Only a walk that is in progress can record a failure and advance.",
          },
          ProceedWithErrorIdTakenError: {
            code: "PROCEED_WITH_ERROR_ID_TAKEN",
            description:
              "Another error already has this id. Reusing one would overwrite the record of an earlier failure.",
          },
          ProceedWithErrorStaleError: {
            code: "PROCEED_WITH_ERROR_STALE",
            description:
              "The queue is no longer on the expected tuple, so the failure would be stamped on the wrong one. Nothing is recorded and nothing moves.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "IN_PROGRESS") {
            throw new ProceedWithErrorNotInProgressError(
              `Only a walk in progress can record a failure and advance; this queue is ${state.status}.`,
            );
          }
          if (
            action.input.expected &&
            !isOnTuple(state, action.input.expected)
          ) {
            throw new ProceedWithErrorStaleError(
              "The queue is no longer on the tuple this caller worked on; the failure would be stamped on the wrong one.",
            );
          }
          if (state.errors.some((error) => error.id === action.input.id)) {
            throw new ProceedWithErrorIdTakenError(
              `An error with id ${action.input.id} is already recorded; reusing it would overwrite an earlier failure.`,
            );
          }

          // Stamped BEFORE the move, or the error would name the tuple after the
          // failing one — which is the single most misleading thing this document
          // could record.
          state.errors.push({
            id: action.input.id,
            message: action.input.message,
            data: action.input.data ?? null,
            cursors: currentTuple(state),
          });

          advance(state);
        },
      }),
    }),
  },
);
