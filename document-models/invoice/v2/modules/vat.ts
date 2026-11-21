/**
 * The Invoice vat operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel, VatCategory } from "../definition.js";
import {
  InvalidVatReasonError,
  InvoiceNotDraftError,
  VatReasonNotFoundError,
} from "../errors.js";

import { code, text } from "../rules.js";

import { CATEGORY_NEEDS_REASON } from "../totals.js";

export const SetVatReasonInput = ph.input("SetVatReasonInput", {
  fields: {
    category: ph.ref(VatCategory, { required: true }),
    code: ph.String(),
    text: ph.String(),
  },
});

export const RemoveVatReasonInput = ph.input("RemoveVatReasonInput", {
  fields: { category: ph.ref(VatCategory, { required: true }) },
});

export const invoiceVat = invoiceModel.module("vat", {
  description: "VAT exemption reasons per category",
  operations: (scopes) => ({
    setVatReason: scopes.global({
      description: "Sets the exemption reason for a VAT category",
      input: SetVatReasonInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        InvalidVatReasonError: {
          code: "INVALID_VAT_REASON",
          description:
            "Standard and zero-rated VAT take no exemption reason; a reason needs a code or a text",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "VAT reasons are fixed once the invoice is issued",
          );
        if (!CATEGORY_NEEDS_REASON[i.category])
          throw new InvalidVatReasonError(
            "Standard and zero-rated VAT take no exemption reason",
          );
        const reasonCode = code(i.code);
        const reasonText = text(i.text);
        if (!reasonCode && !reasonText)
          throw new InvalidVatReasonError(
            "A reason needs a VATEX code or the legal mention",
          );
        const reason = {
          category: i.category,
          code: reasonCode,
          text: reasonText,
        };
        const index = state.vatReasons.findIndex(
          (r) => r.category === i.category,
        );
        if (index >= 0) state.vatReasons[index] = reason;
        else state.vatReasons.push(reason);
      },
    }),
    removeVatReason: scopes.global({
      description: "Removes the exemption reason for a VAT category",
      input: RemoveVatReasonInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        VatReasonNotFoundError: {
          code: "VAT_REASON_NOT_FOUND",
          description: "No reason for that category",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "VAT reasons are fixed once the invoice is issued",
          );
        const index = state.vatReasons.findIndex(
          (r) => r.category === action.input.category,
        );
        if (index < 0)
          throw new VatReasonNotFoundError("No reason for that category");
        state.vatReasons.splice(index, 1);
      },
    }),
  }),
});
