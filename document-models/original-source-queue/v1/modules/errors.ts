/**
 * The OriginalSourceQueue errors operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  ReportErrorIdTakenError,
  ReportErrorNotInProgressError,
} from "../errors.js";

import { currentTuple } from "../machine.js";

export const ReportErrorInput = ph.input("ReportErrorInput", {
  fields: {
    id: ph.OID({ required: true }),
    message: ph.String({ required: true }),
    data: ph.Unknown(),
  },
});

export const originalSourceQueueErrors = originalSourceQueueModel.module(
  "errors",
  {
    description: "Recording a failure against the tuple that produced it.",
    operations: (scopes) => ({
      reportError: scopes.global({
        description:
          "Record a failure for the current tuple without advancing.",
        input: ReportErrorInput,
        errors: {
          ReportErrorNotInProgressError: {
            code: "REPORT_ERROR_NOT_IN_PROGRESS",
            description:
              "A failure can only be recorded against a tuple, and there is no current tuple unless the walk is in progress.",
          },
          ReportErrorIdTakenError: {
            code: "REPORT_ERROR_ID_TAKEN",
            description: "Another error already has this id.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "IN_PROGRESS") {
            throw new ReportErrorNotInProgressError(
              `A failure is recorded against the current tuple, and there is none unless the walk is in progress; this queue is ${state.status}.`,
            );
          }
          if (state.errors.some((error) => error.id === action.input.id)) {
            throw new ReportErrorIdTakenError(
              `An error with id ${action.input.id} is already recorded.`,
            );
          }

          state.errors.push({
            id: action.input.id,
            message: action.input.message,
            data: action.input.data ?? null,
            cursors: currentTuple(state),
          });
        },
      }),
    }),
  },
);
