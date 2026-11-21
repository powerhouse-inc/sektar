/**
 * The Invoice parties operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  invoiceModel,
  SetBuyerInput as SetBuyerInput2,
} from "../definition.js";
import type { InvoiceParty, SetBuyerInput } from "../../compat/v2/schema.js";
import { InvoiceNotDraftError } from "../errors.js";

import { code, text } from "../rules.js";

export const SetSellerInput = ph.input("SetSellerInput", {
  fields: {
    name: ph.String(),
    contactId: ph.PHID(),
    vatId: ph.String(),
    registrationId: ph.String(),
    registrationScheme: ph.String(),
    endpointId: ph.String(),
    endpointScheme: ph.String(),
    email: ph.String(),
    phone: ph.String(),
    street: ph.String(),
    additionalStreet: ph.String(),
    postalCode: ph.String(),
    city: ph.String(),
    region: ph.String(),
    country: ph.String(),
  },
});

/** A party's fields from an input: trimmed, codes upper-cased, VAT ids without spaces. */
function applyParty(party: InvoiceParty, i: SetBuyerInput): void {
  for (const key of [
    "name",
    "registrationId",
    "registrationScheme",
    "endpointId",
    "endpointScheme",
    "email",
    "phone",
    "street",
    "additionalStreet",
    "postalCode",
    "city",
    "region",
  ] as const) {
    if (i[key] !== undefined) party[key] = text(i[key]);
  }
  if (i.contactId !== undefined) party.contactId = i.contactId ?? null;
  if (i.vatId !== undefined)
    party.vatId = code(i.vatId)?.replace(/\s+/g, "") ?? null;
  if (i.country !== undefined) party.country = code(i.country);
}

export const invoiceParties = invoiceModel.module("parties", {
  description: "Seller and buyer, copied onto the invoice",
  operations: (scopes) => ({
    setSeller: scopes.global({
      description: "Sets the seller fields; omitted fields stay, null clears",
      input: SetSellerInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "The parties are fixed once the invoice is issued",
          );
        applyParty(state.seller, action.input);
      },
    }),
    setBuyer: scopes.global({
      description: "Sets the buyer fields; omitted fields stay, null clears",
      input: SetBuyerInput2,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "The parties are fixed once the invoice is issued",
          );
        applyParty(state.buyer, action.input);
      },
    }),
  }),
});
