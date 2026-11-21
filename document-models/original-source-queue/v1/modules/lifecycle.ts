/**
 * The OriginalSourceQueue lifecycle operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  PauseNotInProgressError,
  ResetAlreadyDraftError,
  StartNotDraftError,
  StartWithoutCursorsError,
  TerminateAlreadyFinishedError,
  UnpauseNotPausedError,
} from "../errors.js";

import { advance, recalculate } from "../machine.js";

export const StartInput = ph.input("StartInput", {
  fields: { _: ph.Boolean() },
});

export const PauseInput = ph.input("PauseInput", {
  fields: { _: ph.Boolean() },
});

export const UnpauseInput = ph.input("UnpauseInput", {
  fields: { _: ph.Boolean() },
});

export const ResetInput = ph.input("ResetInput", {
  fields: { _: ph.Boolean() },
});

export const TerminateInput = ph.input("TerminateInput", {
  fields: { _: ph.Boolean() },
});

export const originalSourceQueueLifecycle = originalSourceQueueModel.module(
  "lifecycle",
  {
    description: "Moving between DRAFT, IN_PROGRESS, PAUSED and FINISHED.",
    operations: (scopes) => ({
      start: scopes.global({
        description:
          "Begin the walk and hand out the first tuple. DRAFT -> IN_PROGRESS.",
        input: StartInput,
        errors: {
          StartNotDraftError: {
            code: "START_NOT_DRAFT",
            description:
              "Only a draft can be started. Use UNPAUSE to resume a paused walk, or RESET to begin again.",
          },
          StartWithoutCursorsError: {
            code: "START_WITHOUT_CURSORS",
            description:
              "A queue with no cursors describes no loop, so starting it would finish it in the same breath. Define at least one cursor first.",
          },
        },
        reduce(state, _input) {
          if (state.status !== "DRAFT") {
            throw new StartNotDraftError(
              `Only a draft can be started; this queue is ${state.status}.`,
            );
          }
          if (state.cursors.length === 0) {
            throw new StartWithoutCursorsError(
              "This queue has no cursors, so it describes no loop and starting it would finish it immediately.",
            );
          }

          state.status = "IN_PROGRESS";
          state.errors = [];
          state.cursors.forEach((cursor) => {
            cursor.position = 0;
          });
          // Not yet handed out: the first advance realises position zero rather
          // than stepping past it.
          state.awaitingValues = true;
          advance(state);
        },
      }),
      pause: scopes.global({
        description: "Hold the walk where it is. IN_PROGRESS -> PAUSED.",
        input: PauseInput,
        errors: {
          PauseNotInProgressError: {
            code: "PAUSE_NOT_IN_PROGRESS",
            description: "Only a walk that is in progress can be paused.",
          },
        },
        reduce(state, _input) {
          if (state.status !== "IN_PROGRESS") {
            throw new PauseNotInProgressError(
              `Only a walk in progress can be paused; this queue is ${state.status}.`,
            );
          }
          state.status = "PAUSED";
        },
      }),
      unpause: scopes.global({
        description: "Resume exactly where it stopped. PAUSED -> IN_PROGRESS.",
        input: UnpauseInput,
        errors: {
          UnpauseNotPausedError: {
            code: "UNPAUSE_NOT_PAUSED",
            description: "Only a paused walk can be resumed.",
          },
        },
        reduce(state, _input) {
          if (state.status !== "PAUSED") {
            throw new UnpauseNotPausedError(
              `Only a paused walk can be resumed; this queue is ${state.status}.`,
            );
          }
          state.status = "IN_PROGRESS";
          // The tuple it stopped on is still the tuple to work, so this resumes
          // rather than advances.
          recalculate(state);
        },
      }),
      reset: scopes.global({
        description:
          "Return to DRAFT. Cursor definitions and collection values survive; positions, errors and memory are cleared.",
        input: ResetInput,
        errors: {
          ResetAlreadyDraftError: {
            code: "RESET_ALREADY_DRAFT",
            description:
              "The queue is already a draft, so there is no position, error or memory to clear.",
          },
        },
        reduce(state, _input) {
          if (state.status === "DRAFT") {
            throw new ResetAlreadyDraftError(
              "This queue is already a draft, so there is no position, error or memory to clear.",
            );
          }

          // Definitions and queued values survive; everything the run produced
          // does not. A reset is for running the same space again after fixing
          // something, so the space itself must stay.
          state.status = "DRAFT";
          state.errors = [];
          state.memory = [];
          recalculate(state);
        },
      }),
      terminate: scopes.global({
        description:
          "Stop for good without walking the rest. Any status but FINISHED -> FINISHED.",
        input: TerminateInput,
        errors: {
          TerminateAlreadyFinishedError: {
            code: "TERMINATE_ALREADY_FINISHED",
            description: "The queue has already finished.",
          },
        },
        reduce(state, _input) {
          if (state.status === "FINISHED") {
            throw new TerminateAlreadyFinishedError(
              "This queue has already finished.",
            );
          }
          state.status = "FINISHED";
          recalculate(state);
        },
      }),
    }),
  },
);
