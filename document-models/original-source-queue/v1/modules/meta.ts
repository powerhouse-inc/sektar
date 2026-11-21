/**
 * The OriginalSourceQueue meta operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import { SetCursorDescriptionCursorNotFoundError } from "../errors.js";

export const SetDescriptionInput = ph.input("SetDescriptionInput", {
  fields: { description: ph.String() },
});

export const SetCursorDescriptionInput = ph.input("SetCursorDescriptionInput", {
  fields: { id: ph.OID({ required: true }), description: ph.String() },
});

export const originalSourceQueueMeta = originalSourceQueueModel.module("meta", {
  description:
    "Descriptions, editable in any status because they never affect the walk.",
  operations: (scopes) => ({
    setDescription: scopes.global({
      description: "Describe what this queue backfills.",
      input: SetDescriptionInput,
      reduce(state, _input, { action }) {
        state.description = action.input.description ?? null;
      },
    }),
    setCursorDescription: scopes.global({
      description: "Describe one cursor.",
      input: SetCursorDescriptionInput,
      errors: {
        SetCursorDescriptionCursorNotFoundError: {
          code: "SET_CURSOR_DESCRIPTION_CURSOR_NOT_FOUND",
          description: "There is no cursor with that id.",
        },
      },
      reduce(state, _input, { action }) {
        const cursor = state.cursors.find((c) => c.id === action.input.id);
        if (!cursor) {
          throw new SetCursorDescriptionCursorNotFoundError(
            `There is no cursor ${action.input.id}.`,
          );
        }
        cursor.description = action.input.description ?? null;
      },
    }),
  }),
});
