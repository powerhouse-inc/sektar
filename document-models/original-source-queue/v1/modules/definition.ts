/**
 * The OriginalSourceQueue definition operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { originalSourceQueueModel } from "../definition.js";
import {
  CollectionCursorCollectionNotFoundError,
  CollectionCursorIdTakenError,
  CollectionIdTakenError,
  CreateCollectionCursorNotDraftError,
  CreateCollectionNotDraftError,
  CreateDateTimeCursorNotDraftError,
  CreateNumberCursorNotDraftError,
  CursorOrderMismatchError,
  DateTimeCursorDeltaNotPositiveError,
  DateTimeCursorEmptySpanError,
  DateTimeCursorIdTakenError,
  NumberCursorIdTakenError,
  NumberCursorStepNotPositiveError,
  ReorderCursorsNotDraftError,
  SetCursorNameCursorNotFoundError,
  SetCursorNameNotDraftError,
} from "../errors.js";

import { recalculate } from "../machine.js";

export const CreateDateTimeCursorInput = ph.input("CreateDateTimeCursorInput", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    description: ph.String(),
    first: ph.DateTime({ required: true }),
    last: ph.DateTime({ required: true }),
    deltaSeconds: ph.Int({ required: true }),
  },
});

export const CreateNumberCursorInput = ph.input("CreateNumberCursorInput", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    description: ph.String(),
    first: ph.Int({ required: true }),
    last: ph.Int({ required: true }),
    step: ph.Int({ required: true }),
  },
});

export const CreateCollectionCursorInput = ph.input(
  "CreateCollectionCursorInput",
  {
    fields: {
      id: ph.OID({ required: true }),
      name: ph.String(),
      description: ph.String(),
      collection: ph.OID({ required: true }),
    },
  },
);

export const ReorderCursorsInput = ph.input("ReorderCursorsInput", {
  fields: { order: ph.list(ph.OID({ required: true }), { required: true }) },
});

export const SetCursorNameInput = ph.input("SetCursorNameInput", {
  fields: { id: ph.OID({ required: true }), name: ph.String() },
});

export const CreateCollectionInput = ph.input("CreateCollectionInput", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String({ required: true }),
    values: ph.list(ph.Unknown({ required: true })),
  },
});

export const originalSourceQueueDefinition = originalSourceQueueModel.module(
  "definition",
  {
    description:
      "Shaping the loops. Only while DRAFT, because changing the space mid-walk would invalidate every position already handed out.",
    operations: (scopes) => ({
      createDateTimeCursor: scopes.global({
        description:
          "Append a cursor that walks time in intervals. first and last set the direction of travel.",
        input: CreateDateTimeCursorInput,
        errors: {
          CreateDateTimeCursorNotDraftError: {
            code: "CREATE_DATE_TIME_CURSOR_NOT_DRAFT",
            description:
              "Cursors may only be added while the queue is a draft. Adding one to a running walk would change the shape of the space underneath positions already handed out.",
          },
          DateTimeCursorIdTakenError: {
            code: "DATE_TIME_CURSOR_ID_TAKEN",
            description: "Another cursor already has this id.",
          },
          DateTimeCursorDeltaNotPositiveError: {
            code: "DATE_TIME_CURSOR_DELTA_NOT_POSITIVE",
            description:
              "deltaSeconds must be greater than zero. Direction of travel comes from first and last, so a zero or negative interval width would simply never terminate.",
          },
          DateTimeCursorEmptySpanError: {
            code: "DATE_TIME_CURSOR_EMPTY_SPAN",
            description:
              "first and last are the same instant, so there is no interval to hand out. Unlike a number cursor, which would yield one point, a zero-width span covers nothing.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new CreateDateTimeCursorNotDraftError(
              `Cursors may only be added to a draft; this queue is ${state.status}.`,
            );
          }
          if (state.cursors.some((cursor) => cursor.id === action.input.id)) {
            throw new DateTimeCursorIdTakenError(
              `A cursor with id ${action.input.id} already exists.`,
            );
          }
          if (action.input.deltaSeconds <= 0) {
            throw new DateTimeCursorDeltaNotPositiveError(
              `deltaSeconds must be greater than zero; got ${String(action.input.deltaSeconds)}. Direction of travel comes from first and last.`,
            );
          }

          // No parse guard here: DateTime inputs are validated against
          // `z.iso.datetime()` before a reducer ever sees them, so an unreadable
          // instant is rejected at the action layer and this could never fire.
          const from = Date.parse(action.input.first);
          const to = Date.parse(action.input.last);
          if (from === to) {
            // A number cursor with first === last still yields one point; a span
            // of zero width contains no interval at all.
            throw new DateTimeCursorEmptySpanError(
              `first and last are the same instant (${action.input.first}), so there is no interval to hand out.`,
            );
          }

          state.cursors.push({
            id: action.input.id,
            name: action.input.name ?? null,
            description: action.input.description ?? null,
            first: action.input.first,
            last: action.input.last,
            deltaSeconds: action.input.deltaSeconds,
            position: 0,
            current: null,
            next: null,
            finished: false,
            count: 0,
          });
          recalculate(state);
        },
      }),
      createNumberCursor: scopes.global({
        description:
          "Append a cursor that walks whole numbers. first and last set the direction; step is a positive magnitude.",
        input: CreateNumberCursorInput,
        errors: {
          CreateNumberCursorNotDraftError: {
            code: "CREATE_NUMBER_CURSOR_NOT_DRAFT",
            description:
              "Cursors may only be added while the queue is a draft.",
          },
          NumberCursorIdTakenError: {
            code: "NUMBER_CURSOR_ID_TAKEN",
            description: "Another cursor already has this id.",
          },
          NumberCursorStepNotPositiveError: {
            code: "NUMBER_CURSOR_STEP_NOT_POSITIVE",
            description:
              "step must be greater than zero. It is a magnitude: direction of travel comes from first and last, so a signed step would give two ways to say the same thing and one way to contradict it.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new CreateNumberCursorNotDraftError(
              `Cursors may only be added to a draft; this queue is ${state.status}.`,
            );
          }
          if (state.cursors.some((cursor) => cursor.id === action.input.id)) {
            throw new NumberCursorIdTakenError(
              `A cursor with id ${action.input.id} already exists.`,
            );
          }
          if (action.input.step <= 0) {
            throw new NumberCursorStepNotPositiveError(
              `step must be greater than zero; got ${String(action.input.step)}. It is a magnitude — travel from 52 to 1 by writing first: 52, last: 1.`,
            );
          }

          state.cursors.push({
            id: action.input.id,
            name: action.input.name ?? null,
            description: action.input.description ?? null,
            first: action.input.first,
            last: action.input.last,
            step: action.input.step,
            position: 0,
            current: null,
            next: null,
            finished: false,
            count: 0,
          });
          recalculate(state);
        },
      }),
      createCollectionCursor: scopes.global({
        description: "Append a cursor that walks the values of a collection.",
        input: CreateCollectionCursorInput,
        errors: {
          CreateCollectionCursorNotDraftError: {
            code: "CREATE_COLLECTION_CURSOR_NOT_DRAFT",
            description:
              "Cursors may only be added while the queue is a draft.",
          },
          CollectionCursorIdTakenError: {
            code: "COLLECTION_CURSOR_ID_TAKEN",
            description: "Another cursor already has this id.",
          },
          CollectionCursorCollectionNotFoundError: {
            code: "COLLECTION_CURSOR_COLLECTION_NOT_FOUND",
            description:
              "There is no collection with that id to walk. Create the collection first.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new CreateCollectionCursorNotDraftError(
              `Cursors may only be added to a draft; this queue is ${state.status}.`,
            );
          }
          if (state.cursors.some((cursor) => cursor.id === action.input.id)) {
            throw new CollectionCursorIdTakenError(
              `A cursor with id ${action.input.id} already exists.`,
            );
          }
          if (
            !state.collections.some((c) => c.id === action.input.collection)
          ) {
            throw new CollectionCursorCollectionNotFoundError(
              `There is no collection ${action.input.collection} to walk; create it first.`,
            );
          }

          state.cursors.push({
            id: action.input.id,
            name: action.input.name ?? null,
            description: action.input.description ?? null,
            collection: action.input.collection,
            position: 0,
            current: null,
            next: null,
            finished: false,
            count: 0,
          });
          recalculate(state);
        },
      }),
      reorderCursors: scopes.global({
        description:
          "Change the nesting order. The first cursor is the outermost loop.",
        input: ReorderCursorsInput,
        errors: {
          ReorderCursorsNotDraftError: {
            code: "REORDER_CURSORS_NOT_DRAFT",
            description:
              "Nesting order may only change while the queue is a draft; reordering a running walk would reinterpret every position already handed out.",
          },
          CursorOrderMismatchError: {
            code: "CURSOR_ORDER_MISMATCH",
            description:
              "The order given is not a permutation of the existing cursors: it must list every cursor exactly once.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new ReorderCursorsNotDraftError(
              `Nesting order may only change in a draft; this queue is ${state.status}.`,
            );
          }

          const existing = state.cursors.map((cursor) => cursor.id);
          const wanted = action.input.order;
          // A permutation, not a subset: a partial order would silently drop or
          // duplicate a loop.
          const samePopulation =
            wanted.length === existing.length &&
            new Set(wanted).size === wanted.length &&
            wanted.every((id) => existing.includes(id));
          if (!samePopulation) {
            throw new CursorOrderMismatchError(
              `The order must list each of the ${String(existing.length)} cursors exactly once; got ${String(wanted.length)} entries.`,
            );
          }

          state.cursors = wanted.map((id) =>
            state.cursors.find((cursor) => cursor.id === id)!,
          );
          recalculate(state);
        },
      }),
      setCursorName: scopes.global({
        description: "Rename a cursor.",
        input: SetCursorNameInput,
        errors: {
          SetCursorNameNotDraftError: {
            code: "SET_CURSOR_NAME_NOT_DRAFT",
            description:
              "Cursor names may only change while the queue is a draft.",
          },
          SetCursorNameCursorNotFoundError: {
            code: "SET_CURSOR_NAME_CURSOR_NOT_FOUND",
            description: "There is no cursor with that id.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new SetCursorNameNotDraftError(
              `Cursor names may only change in a draft; this queue is ${state.status}.`,
            );
          }
          const cursor = state.cursors.find((c) => c.id === action.input.id);
          if (!cursor) {
            throw new SetCursorNameCursorNotFoundError(
              `There is no cursor ${action.input.id}.`,
            );
          }
          cursor.name = action.input.name ?? null;
        },
      }),
      createCollection: scopes.global({
        description: "Define a queue, optionally seeded with values.",
        input: CreateCollectionInput,
        errors: {
          CreateCollectionNotDraftError: {
            code: "CREATE_COLLECTION_NOT_DRAFT",
            description:
              "Collections may only be defined while the queue is a draft. Values may still be pushed onto them once it is running.",
          },
          CollectionIdTakenError: {
            code: "COLLECTION_ID_TAKEN",
            description: "Another collection already has this id.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.status !== "DRAFT") {
            throw new CreateCollectionNotDraftError(
              `Collections may only be defined in a draft; this queue is ${state.status}. Values can still be pushed once it is running.`,
            );
          }
          if (state.collections.some((c) => c.id === action.input.id)) {
            throw new CollectionIdTakenError(
              `A collection with id ${action.input.id} already exists.`,
            );
          }

          state.collections.push({
            id: action.input.id,
            name: action.input.name,
            values: action.input.values ?? [],
          });
          recalculate(state);
        },
      }),
    }),
  },
);
