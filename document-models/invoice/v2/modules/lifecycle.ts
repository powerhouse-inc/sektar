/**
 * The Invoice lifecycle operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel, PaymentMethod } from "../definition.js";
import {
  InvalidNumberError,
  InvalidPaymentError,
  InvoiceNotDraftError,
  InvoiceNotOpenError,
  InvoicePaidError,
  InvoiceVoidError,
  NoLinesError,
  PaymentNotFoundError,
} from "../errors.js";

import { computeTotals } from "../totals.js";

export const IssueInvoiceInput = ph.input("IssueInvoiceInput", {
  fields: {
    number: ph.String({ required: true }),
    issuedAt: ph.DateTime({ required: true }),
    dueAt: ph.DateTime(),
  },
});

export const RecordPaymentInput = ph.input("RecordPaymentInput", {
  fields: {
    id: ph.OID({ required: true }),
    paidAt: ph.DateTime({ required: true }),
    amount: ph.Float({ required: true }),
    method: ph.ref(PaymentMethod, { required: true }),
    transactionId: ph.String(),
  },
});

export const RemovePaymentInput = ph.input("RemovePaymentInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const VoidInvoiceInput = ph.input("VoidInvoiceInput", {
  fields: { reason: ph.String({ required: true }) },
});

/** Paid once the payments cover what is due, give or take half a cent. */
const settled = (due: number) => due <= 0.005;

export const invoiceLifecycle = invoiceModel.module("lifecycle", {
  description: "Issue, pay, void",
  operations: (scopes) => ({
    issueInvoice: scopes.global({
      description:
        "Issues a draft: it gets its number and dates, and is fixed from then on",
      input: IssueInvoiceInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        NoLinesError: {
          code: "NO_LINES",
          description: "An invoice needs at least one line",
        },
        InvalidNumberError: {
          code: "INVALID_NUMBER",
          description: "An issued invoice needs a number",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Only a draft can be issued");
        if (state.lines.length === 0)
          throw new NoLinesError("An invoice needs at least one line");
        const number = i.number.trim();
        if (!number)
          throw new InvalidNumberError("An issued invoice needs a number");
        state.number = number;
        state.issuedAt = i.issuedAt;
        if (i.dueAt !== undefined && i.dueAt !== null) state.dueAt = i.dueAt;
        state.status = "OPEN";
      },
    }),
    recordPayment: scopes.global({
      description:
        "Records a payment; the invoice is paid once payments cover the total",
      input: RecordPaymentInput,
      errors: {
        InvoiceNotOpenError: {
          code: "INVOICE_NOT_OPEN",
          description: "Payments apply to open invoices only",
        },
        InvalidPaymentError: {
          code: "INVALID_PAYMENT",
          description: "A payment must be positive with a unique id",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "OPEN")
          throw new InvoiceNotOpenError("Payments apply to open invoices only");
        if (!Number.isFinite(i.amount) || i.amount <= 0)
          throw new InvalidPaymentError("A payment must be positive");
        if (state.payments.some((p) => p.id === i.id))
          throw new InvalidPaymentError("The payment id is already used");
        state.payments.push({
          id: i.id,
          paidAt: i.paidAt,
          amount: i.amount,
          method: i.method,
          transactionId: i.transactionId?.trim() || null,
        });
        if (settled(computeTotals(state).due)) state.status = "PAID";
      },
    }),
    removePayment: scopes.global({
      description:
        "Removes a payment recorded by mistake; a paid invoice opens again",
      input: RemovePaymentInput,
      errors: {
        PaymentNotFoundError: {
          code: "PAYMENT_NOT_FOUND",
          description: "No such payment",
        },
        InvoiceVoidError: {
          code: "INVOICE_VOID",
          description: "The invoice is void",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status === "VOID")
          throw new InvoiceVoidError("The invoice is void");
        const index = state.payments.findIndex((p) => p.id === action.input.id);
        if (index < 0) throw new PaymentNotFoundError("No such payment");
        state.payments.splice(index, 1);
        if (state.status === "PAID" && !settled(computeTotals(state).due))
          state.status = "OPEN";
      },
    }),
    voidInvoice: scopes.global({
      description: "Voids a draft or an open invoice",
      input: VoidInvoiceInput,
      errors: {
        InvoicePaidError: {
          code: "INVOICE_PAID",
          description: "A paid invoice cannot be voided",
        },
        InvoiceVoidError: {
          code: "INVOICE_VOID",
          description: "The invoice is already void",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status === "PAID")
          throw new InvoicePaidError("A paid invoice cannot be voided");
        if (state.status === "VOID")
          throw new InvoiceVoidError("The invoice is already void");
        state.status = "VOID";
        state.voidReason = action.input.reason.trim() || null;
      },
    }),
  }),
});
