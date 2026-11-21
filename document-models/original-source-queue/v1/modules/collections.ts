/**
 * The OriginalSourceQueue collections operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  AddCollectionValueCollectionNotFoundError,
  AddCollectionValueEmptyError,
  AddCollectionValueNotInProgressError,
  ClearCollectionCollectionNotFoundError,
  ClearCollectionNotInProgressError,
} from "../errors.js";

import { recalculate } from "../machine.js";

import { isCollectionCursor } from "../utils.js";

export const AddCollectionValueInput = ph.input("AddCollectionValueInput", {
  fields: {
    collection: ph.OID({ required: true }),
    values: ph.list(ph.Unknown({ required: true }), { required: true }),
  },
});

export const ClearCollectionInput = ph.input("ClearCollectionInput", {
  fields: { collection: ph.OID({ required: true }) },
});

export const originalSourceQueueCollections = originalSourceQueueModel.module(
  "collections",
  {
    description: "Queues, filled and drained while the walk runs.",
    operations: (scopes) => ({
      addCollectionValue: scopes.global({
        description:
          "Push one or more values onto a queue. A parked walk resumes on the next advance.",
        input: AddCollectionValueInput,
        errors: {
          AddCollectionValueNotInProgressError: {
            code: "ADD_COLLECTION_VALUE_NOT_IN_PROGRESS",
            description:
              "Values may only be queued while the walk is in progress. Seed a draft queue with CREATE_COLLECTION instead.",
          },
          AddCollectionValueCollectionNotFoundError: {
            code: "ADD_COLLECTION_VALUE_COLLECTION_NOT_FOUND",
            description: "There is no collection with that id.",
          },
          AddCollectionValueEmptyError: {
            code: "ADD_COLLECTION_VALUE_EMPTY",
            description:
              "No values were given. A push that queues nothing is a caller mistake rather than a no-op worth recording.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "IN_PROGRESS") {
            throw new AddCollectionValueNotInProgressError(
              `Values may only be queued while the walk is in progress; this queue is ${state.status}. Seed a draft with CREATE_COLLECTION instead.`,
            );
          }
          const collection = state.collections.find(
            (c) => c.id === action.input.collection,
          );
          if (!collection) {
            throw new AddCollectionValueCollectionNotFoundError(
              `There is no collection ${action.input.collection}.`,
            );
          }
          if (action.input.values.length === 0) {
            throw new AddCollectionValueEmptyError(
              "No values were given, so this push would queue nothing.",
            );
          }

          collection.values.push(...action.input.values);
          // The walk may have been parked on this queue being empty. It stays
          // parked until the next advance, which is what hands the new work out —
          // pushing values is not itself an iteration.
          recalculate(state);
        },
      }),
      clearCollection: scopes.global({
        description:
          "Empty a queue. Any cursor over it restarts from the top, so values pushed afterwards are treated as new work rather than as work already done.",
        input: ClearCollectionInput,
        errors: {
          ClearCollectionNotInProgressError: {
            code: "CLEAR_COLLECTION_NOT_IN_PROGRESS",
            description:
              "Queues may only be cleared while the walk is in progress.",
          },
          ClearCollectionCollectionNotFoundError: {
            code: "CLEAR_COLLECTION_COLLECTION_NOT_FOUND",
            description: "There is no collection with that id.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "IN_PROGRESS") {
            throw new ClearCollectionNotInProgressError(
              `Queues may only be cleared while the walk is in progress; this queue is ${state.status}.`,
            );
          }
          const collection = state.collections.find(
            (c) => c.id === action.input.collection,
          );
          if (!collection) {
            throw new ClearCollectionCollectionNotFoundError(
              `There is no collection ${action.input.collection}.`,
            );
          }

          collection.values = [];

          // Announce the clear to any cursor walking this queue.
          //
          // Length alone cannot tell "the list shrank, those items are gone" from
          // "cleared, and what arrives next is new work" — read as a bare shrink,
          // the machine would conclude there was nothing left and finish the
          // level. Resetting the position and un-entering says explicitly that
          // the next value to arrive is unworked and must be handed out.
          const walkers = state.cursors.filter(
            (cursor) =>
              isCollectionCursor(cursor) &&
              cursor.collection === action.input.collection,
          );
          if (walkers.length > 0) {
            walkers.forEach((cursor) => {
              cursor.position = 0;
            });
            state.awaitingValues = true;
          }
          recalculate(state);
        },
      }),
    }),
  },
);
