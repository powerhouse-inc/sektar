/**
 * The Invoice details operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { InvoiceDirection, invoiceModel } from "../definition.js";
import { InvoiceClosedError, InvoiceIssuedError } from "../errors.js";

export const SetInvoiceDetailsInput = ph.input("SetInvoiceDetailsInput", {
  fields: {
    direction: ph.ref(InvoiceDirection),
    number: ph.String(),
    counterpartyName: ph.String(),
    contactId: ph.String(),
    email: ph.String(),
    vatId: ph.String(),
    address: ph.String(),
    currency: ph.String(),
    reference: ph.String(),
    notes: ph.String(),
    dueAt: ph.DateTime(),
  },
});

export const invoiceDetails = invoiceModel.module("details", {
  description: "Header and counterparty",
  operations: (scopes) => ({
    setInvoiceDetails: scopes.global({
      input: SetInvoiceDetailsInput,
      errors: {
        InvoiceClosedError: {
          code: "INVOICE_CLOSED",
          description: "The invoice is paid or void",
        },
        InvoiceIssuedError: {
          code: "INVOICE_ISSUED",
          description: "The field is fixed after issuing",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status === "PAID" || state.status === "VOID")
          throw new InvoiceClosedError("A paid or void invoice cannot change");
        const i = action.input;
        if (i.direction !== undefined && i.direction !== null) {
          if (state.status !== "DRAFT")
            throw new InvoiceIssuedError(
              "The direction is fixed once the invoice is issued",
            );
          state.direction = i.direction;
        }
        if (i.currency !== undefined && i.currency !== null) {
          if (state.status !== "DRAFT")
            throw new InvoiceIssuedError(
              "The currency is fixed once the invoice is issued",
            );
          state.currency = i.currency;
        }
        if (i.number !== undefined) state.number = i.number;
        if (i.counterpartyName !== undefined)
          state.counterparty.name = i.counterpartyName;
        if (i.contactId !== undefined)
          state.counterparty.contactId = i.contactId;
        if (i.email !== undefined) state.counterparty.email = i.email;
        if (i.vatId !== undefined) state.counterparty.vatId = i.vatId;
        if (i.address !== undefined) state.counterparty.address = i.address;
        if (i.reference !== undefined) state.reference = i.reference;
        if (i.notes !== undefined) state.notes = i.notes;
        if (i.dueAt !== undefined) state.dueAt = i.dueAt;
      },
    }),
  }),
});
