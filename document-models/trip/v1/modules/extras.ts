/**
 * The Trip extras operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { TripExtraKind, tripModel } from "../definition.js";
import { DuplicateItemIdError, ItemNotFoundError } from "../errors.js";

import { costFrom, invoiceFrom, mergeCost } from "../items.js";

export const AddExtraInput = ph.input("AddExtraInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripExtraKind, { required: true }),
    description: ph.String({ required: true }),
    at: ph.DateTime(),
    amount: ph.Float(),
    currency: ph.String(),
    converted: ph.Float(),
    invoiceId: ph.PHID(),
    invoiceLineId: ph.OID(),
    invoiceNumber: ph.String(),
    note: ph.String(),
  },
});

export const UpdateExtraInput = ph.input("UpdateExtraInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripExtraKind),
    description: ph.String(),
    at: ph.DateTime(),
    amount: ph.Float(),
    currency: ph.String(),
    converted: ph.Float(),
    invoiceId: ph.PHID(),
    invoiceLineId: ph.OID(),
    invoiceNumber: ph.String(),
    note: ph.String(),
  },
});

export const RemoveExtraInput = ph.input("RemoveExtraInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const tripExtras = tripModel.module("extras", {
  description: "Event tickets, co-working, connectivity and other costs",
  operations: (scopes) => ({
    addExtra: scopes.global({
      input: AddExtraInput,
      errors: {
        DuplicateItemIdError: {
          code: "DUPLICATE_ITEM_ID",
          description: "An item with this id is already on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.extras.some((x) => x.id === i.id))
          throw new DuplicateItemIdError(`Extra ${i.id} exists`);
        const cost = costFrom(i, state.currency);
        state.extras.push({
          id: i.id,
          kind: i.kind,
          description: i.description,
          at: i.at ?? null,
          cost,
          invoice: invoiceFrom(i),
          note: i.note ?? null,
        });
      },
    }),
    updateExtra: scopes.global({
      input: UpdateExtraInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const item = state.extras.find((x) => x.id === i.id);
        if (!item) throw new ItemNotFoundError(`No extra ${i.id}`);
        if (i.kind) item.kind = i.kind;
        if (i.description) item.description = i.description;
        if (i.at !== undefined) item.at = i.at ?? null;
        if (i.note !== undefined) item.note = i.note ?? null;
        if (
          i.amount !== undefined ||
          i.currency !== undefined ||
          i.converted !== undefined
        )
          item.cost = mergeCost(item.cost, i, state.currency);
        if (i.invoiceId !== undefined) item.invoice = invoiceFrom(i);
      },
    }),
    removeExtra: scopes.global({
      input: RemoveExtraInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const at = state.extras.findIndex((x) => x.id === i.id);
        if (at < 0) throw new ItemNotFoundError(`No extra ${i.id}`);
        state.extras.splice(at, 1);
        state.attachments = state.attachments.filter((a) => a.itemId !== i.id);
      },
    }),
  }),
});
