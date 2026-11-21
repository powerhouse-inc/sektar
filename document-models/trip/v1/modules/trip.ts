/**
 * The Trip trip operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { tripModel, TripPurposeKind, TripStatus } from "../definition.js";
import {
  DuplicateItemIdError,
  InvalidDatesError,
  ItemNotFoundError,
} from "../errors.js";

export const SetDetailsInput = ph.input("SetDetailsInput", {
  fields: {
    title: ph.String(),
    purpose: ph.String(),
    purposeKind: ph.ref(TripPurposeKind),
    startDate: ph.Date(),
    endDate: ph.Date(),
    currency: ph.String(),
    notes: ph.String(),
  },
});

export const SetStatusInput = ph.input("SetStatusInput", {
  fields: { status: ph.ref(TripStatus, { required: true }) },
});

export const SetTravelerInput = ph.input("SetTravelerInput", {
  fields: { name: ph.String(), email: ph.String() },
});

export const SetBillingInput = ph.input("SetBillingInput", {
  fields: {
    billable: ph.Boolean({ required: true }),
    customerId: ph.PHID(),
    customerName: ph.String(),
  },
});

export const AddDestinationInput = ph.input("AddDestinationInput", {
  fields: {
    id: ph.OID({ required: true }),
    city: ph.String({ required: true }),
    country: ph.String(),
    arriveOn: ph.Date(),
    leaveOn: ph.Date(),
  },
});

export const UpdateDestinationInput = ph.input("UpdateDestinationInput", {
  fields: {
    id: ph.OID({ required: true }),
    city: ph.String(),
    country: ph.String(),
    arriveOn: ph.Date(),
    leaveOn: ph.Date(),
  },
});

export const RemoveDestinationInput = ph.input("RemoveDestinationInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const tripTrip = tripModel.module("trip", {
  description: "What the trip is, when and where",
  operations: (scopes) => ({
    setDetails: scopes.global({
      input: SetDetailsInput,
      errors: {
        InvalidDatesError: {
          code: "INVALID_DATES",
          description: "The trip cannot end before it starts",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const start =
          i.startDate !== undefined ? (i.startDate ?? null) : state.startDate;
        const end =
          i.endDate !== undefined ? (i.endDate ?? null) : state.endDate;
        if (start && end && end < start)
          throw new InvalidDatesError(`${end} is before ${start}`);
        if (i.title !== undefined) state.title = i.title ?? null;
        if (i.purpose !== undefined) state.purpose = i.purpose ?? null;
        if (i.purposeKind !== undefined)
          state.purposeKind = i.purposeKind ?? null;
        state.startDate = start;
        state.endDate = end;
        if (i.currency) state.currency = i.currency;
        if (i.notes !== undefined) state.notes = i.notes ?? null;
      },
    }),
    setStatus: scopes.global({
      input: SetStatusInput,
      reduce(state, _input, { action }) {
        state.status = action.input.status;
      },
    }),
    setTraveler: scopes.global({
      input: SetTravelerInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        state.traveler =
          i.name || i.email
            ? { name: i.name ?? null, email: i.email ?? null }
            : null;
      },
    }),
    setBilling: scopes.global({
      input: SetBillingInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        state.billing = {
          billable: i.billable,
          customerId: i.customerId ?? null,
          customerName: i.customerName ?? null,
        };
      },
    }),
    addDestination: scopes.global({
      input: AddDestinationInput,
      errors: {
        DuplicateItemIdError: {
          code: "DUPLICATE_ITEM_ID",
          description: "An item with this id is already on the trip",
        },
        InvalidDatesError: {
          code: "INVALID_DATES",
          description: "The trip cannot end before it starts",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.destinations.some((d) => d.id === i.id))
          throw new DuplicateItemIdError(`Destination ${i.id} exists`);
        if (i.arriveOn && i.leaveOn && i.leaveOn < i.arriveOn)
          throw new InvalidDatesError(`${i.leaveOn} is before ${i.arriveOn}`);
        state.destinations.push({
          id: i.id,
          city: i.city,
          country: i.country ?? null,
          arriveOn: i.arriveOn ?? null,
          leaveOn: i.leaveOn ?? null,
        });
      },
    }),
    updateDestination: scopes.global({
      input: UpdateDestinationInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const d = state.destinations.find((x) => x.id === i.id);
        if (!d) throw new ItemNotFoundError(`No destination ${i.id}`);
        if (i.city) d.city = i.city;
        if (i.country !== undefined) d.country = i.country ?? null;
        if (i.arriveOn !== undefined) d.arriveOn = i.arriveOn ?? null;
        if (i.leaveOn !== undefined) d.leaveOn = i.leaveOn ?? null;
      },
    }),
    removeDestination: scopes.global({
      input: RemoveDestinationInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const at = state.destinations.findIndex(
          (x) => x.id === action.input.id,
        );
        if (at < 0)
          throw new ItemNotFoundError(`No destination ${action.input.id}`);
        state.destinations.splice(at, 1);
      },
    }),
  }),
});
