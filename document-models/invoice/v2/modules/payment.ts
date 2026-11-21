/**
 * The Invoice payment operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel } from "../definition.js";
import { InvoiceNotDraftError } from "../errors.js";

import { code, text } from "../rules.js";

export const SetPaymentInstructionsInput = ph.input(
  "SetPaymentInstructionsInput",
  {
    fields: {
      meansCode: ph.String(),
      meansText: ph.String(),
      account: ph.String(),
      accountName: ph.String(),
      bic: ph.String(),
      remittance: ph.String(),
    },
  },
);

export const invoicePayment = invoiceModel.module("payment", {
  description: "Payment instructions",
  operations: (scopes) => ({
    setPaymentInstructions: scopes.global({
      description: "Sets how to pay; omitted fields stay, null clears",
      input: SetPaymentInstructionsInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "Payment instructions are fixed once the invoice is issued",
          );
        const p = state.paymentInstructions;
        if (i.meansCode !== undefined) p.meansCode = code(i.meansCode);
        if (i.meansText !== undefined) p.meansText = text(i.meansText);
        // An IBAN reads in groups of four but is stored without spaces; any other account stays as given.
        if (i.account !== undefined) {
          const account = text(i.account);
          p.account =
            account && /^[A-Z]{2}\d{2}[A-Z0-9 ]+$/i.test(account)
              ? account.replace(/\s+/g, "").toUpperCase()
              : account;
        }
        if (i.accountName !== undefined) p.accountName = text(i.accountName);
        if (i.bic !== undefined) p.bic = code(i.bic);
        if (i.remittance !== undefined) p.remittance = text(i.remittance);
      },
    }),
  }),
});
