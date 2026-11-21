/**
 * The Integration lifecycle operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { integrationModel } from "../definition.js";

export const ArchiveInput = ph.input("ArchiveInput", {
  fields: {
    _: ph.Boolean({
      description: "The empty-input workaround: ARCHIVE takes nothing",
    }),
  },
});

export const integrationLifecycle = integrationModel.module("lifecycle", {
  description:
    "Removing an integration: the user asks, the reconciler takes down what it built",
  operations: (scopes) => ({
    archive: scopes.global({
      input: ArchiveInput,
      reduce(state, _input) {
        if (!state.intent.archived) {
          state.intent.archived = true;
          state.intent.generation += 1;
        }
      },
    }),
  }),
});
