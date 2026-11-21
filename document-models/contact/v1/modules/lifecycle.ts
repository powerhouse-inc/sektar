/**
 * The Contact lifecycle operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { contactModel } from "../definition.js";
import { StatusUnchangedError } from "../errors.js";

export const ArchiveContactInput = ph.input("ArchiveContactInput", {
  fields: { archived: ph.Boolean({ required: true }) },
});

export const contactLifecycle = contactModel.module("lifecycle", {
  description: "Archive and restore",
  operations: (scopes) => ({
    archiveContact: scopes.global({
      input: ArchiveContactInput,
      errors: {
        StatusUnchangedError: {
          code: "STATUS_UNCHANGED",
          description: "The contact already has that status",
        },
      },
      reduce(state, _input, { action }) {
        const next = action.input.archived ? "ARCHIVED" : "ACTIVE";
        if (state.status === next)
          throw new StatusUnchangedError(
            `The contact is already ${next.toLowerCase()}`,
          );
        state.status = next;
      },
    }),
  }),
});
