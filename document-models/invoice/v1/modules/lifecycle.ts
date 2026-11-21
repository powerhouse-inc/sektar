/**
 * The Invoice lifecycle operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel, PaymentMethod } from "../definition.js";
import {
  InvalidPaymentError,
  InvoiceNotDraftError,
  InvoiceNotOpenError,
  InvoicePaidError,
  InvoiceVoidError,
  NoLinesError,
} from "../errors.js";

export const IssueInvoiceInput = ph.input("IssueInvoiceInput", {
  fields: {
    number: ph.String({ required: true }),
    issuedAt: ph.DateTime({ required: true }),
    dueAt: ph.DateTime({ required: true }),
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

export const VoidInvoiceInput = ph.input("VoidInvoiceInput", {
  fields: { reason: ph.String({ required: true }) },
});

export const invoiceLifecycle = invoiceModel.module("lifecycle", {
  description: "Issue, settle, void",
  operations: (scopes) => ({
    issueInvoice: scopes.global({
      input: IssueInvoiceInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "The invoice was issued before",
        },
        NoLinesError: {
          code: "NO_LINES",
          description: "The invoice has no lines",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Only a draft can be issued");
        if (state.lines.length === 0)
          throw new NoLinesError("An invoice needs at least one line");
        state.number = action.input.number;
        state.issuedAt = action.input.issuedAt;
        state.dueAt = action.input.dueAt;
        state.status = "OPEN";
      },
    }),
    recordPayment: scopes.global({
      input: RecordPaymentInput,
      errors: {
        InvoiceNotOpenError: {
          code: "INVOICE_NOT_OPEN",
          description: "The invoice is not open",
        },
        InvalidPaymentError: {
          code: "INVALID_PAYMENT",
          description: "The payment amount is not positive",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "OPEN")
          throw new InvoiceNotOpenError("Payments apply to open invoices only");
        if (action.input.amount <= 0)
          throw new InvalidPaymentError("A payment must be positive");
        state.payments.push({
          id: action.input.id,
          paidAt: action.input.paidAt,
          amount: action.input.amount,
          method: action.input.method,
          transactionId: action.input.transactionId || null,
        });
        const total = state.lines.reduce(
          (sum, l) => sum + l.quantity * l.unitPrice * (1 + l.vatRate / 100),
          0,
        );
        const paid = state.payments.reduce((sum, p) => sum + p.amount, 0);
        if (paid >= total - 0.005) state.status = "PAID";
      },
    }),
    voidInvoice: scopes.global({
      input: VoidInvoiceInput,
      errors: {
        InvoicePaidError: {
          code: "INVOICE_PAID",
          description: "The invoice is paid",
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
        state.voidReason = action.input.reason;
      },
    }),
  }),
});
