/**
 * The OriginalSourceQueue memory operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  UpdateMemoryFinishedError,
  UpdateMemoryKeyEmptyError,
} from "../errors.js";

export const UpdateMemoryInput = ph.input("UpdateMemoryInput", {
  fields: { key: ph.String({ required: true }), value: ph.Unknown() },
});

export const originalSourceQueueMemory = originalSourceQueueModel.module(
  "memory",
  {
    description: "A named scratchpad carried across iterations.",
    operations: (scopes) => ({
      updateMemory: scopes.global({
        description: "Write a named scratchpad slot. A null value removes it.",
        input: UpdateMemoryInput,
        errors: {
          UpdateMemoryFinishedError: {
            code: "UPDATE_MEMORY_FINISHED",
            description:
              "The queue has finished, so there is no further iteration for a scratchpad value to carry into.",
          },
          UpdateMemoryKeyEmptyError: {
            code: "UPDATE_MEMORY_KEY_EMPTY",
            description: "A memory slot needs a name to be read back by.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status === "FINISHED") {
            throw new UpdateMemoryFinishedError(
              "This queue has finished, so there is no further iteration for a scratchpad value to carry into.",
            );
          }
          const key = action.input.key.trim();
          if (key === "") {
            throw new UpdateMemoryKeyEmptyError(
              "A memory slot needs a name to be read back by.",
            );
          }

          const existing = state.memory.findIndex((entry) => entry.key === key);
          if (action.input.value === null || action.input.value === undefined) {
            if (existing !== -1) state.memory.splice(existing, 1);
            return;
          }
          if (existing === -1) {
            state.memory.push({ key, value: action.input.value });
            return;
          }
          state.memory[existing].value = action.input.value;
        },
      }),
    }),
  },
);
