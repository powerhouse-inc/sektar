/**
 * The Integration backfill operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { BackfillDirection, integrationModel } from "../definition.js";

export const SetBackfillEnabledInput = ph.input("SetBackfillEnabledInput", {
  fields: { enabled: ph.Boolean({ required: true }) },
});

export const AddDateRangeBackfillInput = ph.input("AddDateRangeBackfillInput", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String({ required: true }),
    documentType: ph.String({ required: true }),
    from: ph.DateTime({ required: true }),
    to: ph.DateTime({ required: true }),
    stepSeconds: ph.Int({ required: true }),
    direction: ph.ref(BackfillDirection, { description: "Null: BACKWARD" }),
  },
});

export const AttachBackfillInput = ph.input("AttachBackfillInput", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String({ required: true }),
    documentType: ph.String({ required: true }),
    documentId: ph.PHID({
      required: true,
      description: "An existing backfill document, adopted as it is",
    }),
  },
});

export const RemoveBackfillInput = ph.input("RemoveBackfillInput", {
  fields: {
    id: ph.OID({
      required: true,
      description: "The backfill item; its document is the app's to delete",
    }),
  },
});

export const integrationBackfill = integrationModel.module("backfill", {
  description: "Backfills: the switch and the history to bring in",
  operations: (scopes) => ({
    setBackfillEnabled: scopes.global({
      input: SetBackfillEnabledInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
      },
      reduce(state, _input, { action, errors: { NotInitializedError } }) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        state.intent.backfill.enabled = action.input.enabled;
        state.intent.generation += 1;
      },
    }),
    addDateRangeBackfill: scopes.global({
      input: AddDateRangeBackfillInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
        DuplicateBackfillIdError: {
          code: "DUPLICATE_BACKFILL_ID",
          description: "A backfill with this id exists",
        },
        InvalidRangeError: {
          code: "INVALID_RANGE",
          description:
            "A date range starts before it ends, in slices of at least a minute",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: {
            DuplicateBackfillIdError,
            InvalidRangeError,
            NotInitializedError,
          },
        },
      ) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        const i = action.input;
        if (state.intent.backfill.items.some((b) => b.id === i.id))
          throw new DuplicateBackfillIdError(`A backfill ${i.id} exists`);
        if (
          !(Date.parse(i.from) < Date.parse(i.to)) ||
          !Number.isInteger(i.stepSeconds) ||
          i.stepSeconds < 60
        )
          throw new InvalidRangeError(
            `${i.from} to ${i.to} in ${i.stepSeconds} s slices`,
          );
        state.intent.backfill.items.push({
          id: i.id,
          label: i.label,
          documentType: i.documentType,
          documentId: null,
          request: {
            from: i.from,
            to: i.to,
            stepSeconds: i.stepSeconds,
            direction: i.direction ?? null,
          },
        });
        state.intent.generation += 1;
      },
    }),
    attachBackfill: scopes.global({
      input: AttachBackfillInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
        DuplicateBackfillIdError: {
          code: "DUPLICATE_BACKFILL_ID",
          description: "A backfill with this id exists",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { DuplicateBackfillIdError, NotInitializedError } },
      ) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        const i = action.input;
        if (state.intent.backfill.items.some((b) => b.id === i.id))
          throw new DuplicateBackfillIdError(`A backfill ${i.id} exists`);
        state.intent.backfill.items.push({
          id: i.id,
          label: i.label,
          documentType: i.documentType,
          documentId: i.documentId,
          request: null,
        });
        state.intent.generation += 1;
      },
    }),
    removeBackfill: scopes.global({
      input: RemoveBackfillInput,
      errors: {
        UnknownBackfillError: {
          code: "UNKNOWN_BACKFILL",
          description: "The integration has no backfill item with this id",
        },
      },
      reduce(state, _input, { action, errors: { UnknownBackfillError } }) {
        const items = state.intent.backfill.items;
        const index = items.findIndex((b) => b.id === action.input.id);
        if (index < 0)
          throw new UnknownBackfillError(`No backfill ${action.input.id}`);
        items.splice(index, 1);
        if (state.intent.backfill.pinnedId === action.input.id)
          state.intent.backfill.pinnedId = null;
        state.intent.generation += 1;
      },
    }),
  }),
});
