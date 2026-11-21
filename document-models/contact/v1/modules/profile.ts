/**
 * The Contact profile operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  ContactKind,
  contactModel,
  TransactionCategory,
} from "../definition.js";
import {
  DuplicateTagError,
  InvalidTagError,
  InvalidTermsError,
  TagNotFoundError,
} from "../errors.js";

export const SetProfileInput = ph.input("SetProfileInput", {
  fields: {
    name: ph.String(),
    kind: ph.ref(ContactKind),
    email: ph.String(),
    phone: ph.String(),
    website: ph.String(),
    vatId: ph.String(),
    registrationNumber: ph.String(),
    notes: ph.String(),
  },
});

export const SetAddressInput = ph.input("SetAddressInput", {
  fields: {
    street: ph.String(),
    postalCode: ph.String(),
    city: ph.String(),
    country: ph.String(),
  },
});

export const SetBankDetailsInput = ph.input("SetBankDetailsInput", {
  fields: { iban: ph.String(), bic: ph.String(), accountHolder: ph.String() },
});

export const SetPaymentTermsInput = ph.input("SetPaymentTermsInput", {
  fields: {
    paymentTermsDays: ph.Int({ required: true }),
    defaultCategory: ph.ref(TransactionCategory),
  },
});

export const AddTagInput = ph.input("AddTagInput", {
  fields: { tag: ph.String({ required: true }) },
});

export const RemoveTagInput = ph.input("RemoveTagInput", {
  fields: { tag: ph.String({ required: true }) },
});

export const contactProfile = contactModel.module("profile", {
  description: "Identity, address, bank, terms",
  operations: (scopes) => ({
    setProfile: scopes.global({
      input: SetProfileInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        if (i.name !== undefined) state.name = i.name;
        if (i.kind !== undefined && i.kind !== null) state.kind = i.kind;
        if (i.email !== undefined) state.email = i.email;
        if (i.phone !== undefined) state.phone = i.phone;
        if (i.website !== undefined) state.website = i.website;
        if (i.vatId !== undefined) state.vatId = i.vatId;
        if (i.registrationNumber !== undefined)
          state.registrationNumber = i.registrationNumber;
        if (i.notes !== undefined) state.notes = i.notes;
      },
    }),
    setAddress: scopes.global({
      input: SetAddressInput,
      reduce(state, _input, { action }) {
        state.address = {
          street: action.input.street ?? null,
          postalCode: action.input.postalCode ?? null,
          city: action.input.city ?? null,
          country: action.input.country ?? null,
        };
      },
    }),
    setBankDetails: scopes.global({
      input: SetBankDetailsInput,
      reduce(state, _input, { action }) {
        state.bank = {
          iban: action.input.iban ?? null,
          bic: action.input.bic ?? null,
          accountHolder: action.input.accountHolder ?? null,
        };
      },
    }),
    setPaymentTerms: scopes.global({
      input: SetPaymentTermsInput,
      errors: {
        InvalidTermsError: {
          code: "INVALID_TERMS",
          description: "Payment terms must be zero or more days",
        },
      },
      reduce(state, _input, { action }) {
        if (action.input.paymentTermsDays < 0)
          throw new InvalidTermsError("Payment terms cannot be negative");
        state.paymentTermsDays = action.input.paymentTermsDays;
        if (
          action.input.defaultCategory !== undefined &&
          action.input.defaultCategory !== null
        ) {
          state.defaultCategory = action.input.defaultCategory;
        }
      },
    }),
    addTag: scopes.global({
      input: AddTagInput,
      errors: {
        InvalidTagError: {
          code: "INVALID_TAG",
          description: "The tag is empty",
        },
        DuplicateTagError: {
          code: "DUPLICATE_TAG",
          description: "The tag exists already",
        },
      },
      reduce(state, _input, { action }) {
        const tag = action.input.tag.trim();
        if (tag.length === 0) throw new InvalidTagError("A tag needs text");
        if (state.tags.includes(tag))
          throw new DuplicateTagError(`Tag ${tag} exists`);
        state.tags.push(tag);
      },
    }),
    removeTag: scopes.global({
      input: RemoveTagInput,
      errors: {
        TagNotFoundError: { code: "TAG_NOT_FOUND", description: "No such tag" },
      },
      reduce(state, _input, { action }) {
        const index = state.tags.indexOf(action.input.tag);
        if (index === -1)
          throw new TagNotFoundError(`Tag ${action.input.tag} not found`);
        state.tags.splice(index, 1);
      },
    }),
  }),
});
