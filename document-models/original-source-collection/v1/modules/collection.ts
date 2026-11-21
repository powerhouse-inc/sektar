/**
 * The OriginalSourceCollection collection operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceCollectionModel } from "../definition.js";
import {
  CollectionAlreadyDiscardedError,
  CollectionNotDiscardedError,
} from "../errors.js";

import { recalculate } from "../derived.js";

export const SetTitleInput = ph.input("SetTitleInput", {
  fields: { title: ph.String() },
});

export const SetDescriptionInput = ph.input("SetDescriptionInput", {
  fields: { description: ph.String() },
});

export const SetProvenanceInput = ph.input("SetProvenanceInput", {
  fields: { queue: ph.PHID(), system: ph.String(), detail: ph.Unknown() },
});

export const DiscardCollectionInput = ph.input("DiscardCollectionInput", {
  fields: { _: ph.Boolean() },
});

export const RestoreCollectionInput = ph.input("RestoreCollectionInput", {
  fields: { _: ph.Boolean() },
});

export const originalSourceCollectionCollection =
  originalSourceCollectionModel.module("collection", {
    description:
      "The collection itself: what it is called, where it came from, and whether it is still live.",
    operations: (scopes) => ({
      setTitle: scopes.global({
        description:
          "Title the collection. Named SET_TITLE rather than SET_NAME because SET_NAME is a reserved base action — a model defining it would silently override the document's own rename.",
        input: SetTitleInput,
        reduce(state, _input, { action }) {
          state.title = action.input.title ?? null;
        },
      }),
      setDescription: scopes.global({
        description: "Describe what this collection holds.",
        input: SetDescriptionInput,
        reduce(state, _input, { action }) {
          state.description = action.input.description ?? null;
        },
      }),
      setProvenance: scopes.global({
        description:
          "Record where the contents came from, and the queue that drove the capture.",
        input: SetProvenanceInput,
        reduce(state, _input, { action }) {
          state.provenance = {
            queue: action.input.queue ?? null,
            system: action.input.system ?? null,
            detail: action.input.detail ?? null,
          };
        },
      }),
      discardCollection: scopes.global({
        description:
          "Abandon the whole collection. Nothing is deleted; capture into it is refused until it is restored.",
        input: DiscardCollectionInput,
        errors: {
          CollectionAlreadyDiscardedError: {
            code: "COLLECTION_ALREADY_DISCARDED",
            description: "This collection has already been abandoned.",
          },
        },
        reduce(state, _input) {
          if (state.status === "DISCARDED") {
            throw new CollectionAlreadyDiscardedError(
              "This collection has already been abandoned.",
            );
          }
          // Sticky: recalculate leaves DISCARDED alone, because abandoning a
          // collection is a decision and a roll-up would undo it on the next
          // operation.
          state.status = "DISCARDED";
          recalculate(state);
        },
      }),
      restoreCollection: scopes.global({
        description:
          "Undo a discard. The status goes back to being calculated from the sources.",
        input: RestoreCollectionInput,
        errors: {
          CollectionNotDiscardedError: {
            code: "COLLECTION_NOT_DISCARDED",
            description:
              "This collection is live, so there is nothing to restore. Its status is calculated from its sources.",
          },
        },
        reduce(state, _input) {
          if (state.status !== "DISCARDED") {
            throw new CollectionNotDiscardedError(
              "This collection is live, so there is nothing to restore; its status is calculated from its sources.",
            );
          }
          // Anything not DISCARDED lets the roll-up take over again.
          state.status = "NEW";
          recalculate(state);
        },
      }),
    }),
  });
