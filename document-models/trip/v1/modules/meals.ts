/**
 * The Trip meals operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { TripMealKind, tripModel } from "../definition.js";
import { DuplicateItemIdError, ItemNotFoundError } from "../errors.js";

import { costFrom, invoiceFrom, mergeCost } from "../items.js";

export const AddMealInput = ph.input("AddMealInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripMealKind, { required: true }),
    venue: ph.String(),
    at: ph.DateTime(),
    attendees: ph.String(),
    amount: ph.Float(),
    currency: ph.String(),
    converted: ph.Float(),
    invoiceId: ph.PHID(),
    invoiceLineId: ph.OID(),
    invoiceNumber: ph.String(),
    note: ph.String(),
  },
});

export const UpdateMealInput = ph.input("UpdateMealInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripMealKind),
    venue: ph.String(),
    at: ph.DateTime(),
    attendees: ph.String(),
    amount: ph.Float(),
    currency: ph.String(),
    converted: ph.Float(),
    invoiceId: ph.PHID(),
    invoiceLineId: ph.OID(),
    invoiceNumber: ph.String(),
    note: ph.String(),
  },
});

export const RemoveMealInput = ph.input("RemoveMealInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const tripMeals = tripModel.module("meals", {
  description: "Breakfasts, lunches, dinners, coffees",
  operations: (scopes) => ({
    addMeal: scopes.global({
      input: AddMealInput,
      errors: {
        DuplicateItemIdError: {
          code: "DUPLICATE_ITEM_ID",
          description: "An item with this id is already on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.meals.some((x) => x.id === i.id))
          throw new DuplicateItemIdError(`Meal ${i.id} exists`);
        const cost = costFrom(i, state.currency);
        state.meals.push({
          id: i.id,
          kind: i.kind,
          venue: i.venue ?? null,
          at: i.at ?? null,
          attendees: i.attendees ?? null,
          cost,
          invoice: invoiceFrom(i),
          note: i.note ?? null,
        });
      },
    }),
    updateMeal: scopes.global({
      input: UpdateMealInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const item = state.meals.find((x) => x.id === i.id);
        if (!item) throw new ItemNotFoundError(`No meal ${i.id}`);
        if (i.kind) item.kind = i.kind;
        if (i.venue !== undefined) item.venue = i.venue ?? null;
        if (i.at !== undefined) item.at = i.at ?? null;
        if (i.attendees !== undefined) item.attendees = i.attendees ?? null;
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
    removeMeal: scopes.global({
      input: RemoveMealInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const at = state.meals.findIndex((x) => x.id === i.id);
        if (at < 0) throw new ItemNotFoundError(`No meal ${i.id}`);
        state.meals.splice(at, 1);
        state.attachments = state.attachments.filter((a) => a.itemId !== i.id);
      },
    }),
  }),
});
