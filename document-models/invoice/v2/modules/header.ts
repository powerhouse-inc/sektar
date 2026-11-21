/**
 * The Invoice header operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { InvoiceDirection, InvoiceKind, invoiceModel } from "../definition.js";
import {
  DuplicateReferenceError,
  InvalidPeriodError,
  InvoiceClosedError,
  InvoiceNotDraftError,
  ReferenceNotFoundError,
} from "../errors.js";

import { text } from "../rules.js";

export const SetHeaderInput = ph.input("SetHeaderInput", {
  fields: {
    kind: ph.ref(InvoiceKind),
    direction: ph.ref(InvoiceDirection),
    subject: ph.String(),
    dueAt: ph.DateTime(),
    deliveredAt: ph.DateTime(),
    periodStart: ph.DateTime(),
    periodEnd: ph.DateTime(),
    paymentTerms: ph.String(),
    notes: ph.String(),
    buyerReference: ph.String(),
    orderReference: ph.String(),
    contractReference: ph.String(),
    projectReference: ph.String(),
    roundingAmount: ph.Float(),
  },
});

export const AddPrecedingInvoiceInput = ph.input("AddPrecedingInvoiceInput", {
  fields: {
    id: ph.OID({ required: true }),
    number: ph.String({ required: true }),
    issuedAt: ph.DateTime(),
    documentId: ph.PHID(),
  },
});

export const RemovePrecedingInvoiceInput = ph.input(
  "RemovePrecedingInvoiceInput",
  { fields: { id: ph.OID({ required: true }) } },
);

/** Fields that stay editable once an invoice is issued: they arrange payment, not what was invoiced. */
const AFTER_ISSUE = new Set(["dueAt", "paymentTerms", "notes"]);

export const invoiceHeader = invoiceModel.module("header", {
  description: "Kind, direction, subject, dates and references",
  operations: (scopes) => ({
    setHeader: scopes.global({
      description: "Sets the header fields; omitted fields stay, null clears",
      input: SetHeaderInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        InvoiceClosedError: {
          code: "INVOICE_CLOSED",
          description: "A paid or void invoice cannot change",
        },
        InvalidPeriodError: {
          code: "INVALID_PERIOD",
          description: "The period ends before it starts",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status === "PAID" || state.status === "VOID")
          throw new InvoiceClosedError("A paid or void invoice cannot change");
        if (state.status === "OPEN") {
          const fixed = Object.entries(i).find(
            ([key, value]) => value !== undefined && !AFTER_ISSUE.has(key),
          );
          if (fixed)
            throw new InvoiceNotDraftError(
              `The ${fixed[0]} is fixed once the invoice is issued`,
            );
        }
        const start =
          i.periodStart !== undefined
            ? i.periodStart
            : (state.period?.start ?? null);
        const end =
          i.periodEnd !== undefined ? i.periodEnd : (state.period?.end ?? null);
        if (start && end && end < start)
          throw new InvalidPeriodError("The period ends before it starts");

        if (i.kind) state.kind = i.kind;
        if (i.direction) state.direction = i.direction;
        if (i.subject !== undefined) state.subject = text(i.subject);
        if (i.dueAt !== undefined) state.dueAt = i.dueAt ?? null;
        if (i.deliveredAt !== undefined)
          state.deliveredAt = i.deliveredAt ?? null;
        if (i.periodStart !== undefined || i.periodEnd !== undefined)
          state.period = start || end ? { start, end } : null;
        if (i.paymentTerms !== undefined)
          state.paymentTerms = text(i.paymentTerms);
        if (i.notes !== undefined) state.notes = text(i.notes);
        if (i.buyerReference !== undefined)
          state.references.buyerReference = text(i.buyerReference);
        if (i.orderReference !== undefined)
          state.references.orderReference = text(i.orderReference);
        if (i.contractReference !== undefined)
          state.references.contractReference = text(i.contractReference);
        if (i.projectReference !== undefined)
          state.references.projectReference = text(i.projectReference);
        if (i.roundingAmount !== undefined)
          state.roundingAmount =
            i.roundingAmount === 0 ? null : (i.roundingAmount ?? null);
      },
    }),
    addPrecedingInvoice: scopes.global({
      description: "References an invoice this credit note corrects",
      input: AddPrecedingInvoiceInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        DuplicateReferenceError: {
          code: "DUPLICATE_REFERENCE",
          description: "The id is already used",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "References are fixed once the invoice is issued",
          );
        if (state.precedingInvoices.some((p) => p.id === i.id))
          throw new DuplicateReferenceError("The id is already used");
        state.precedingInvoices.push({
          id: i.id,
          number: i.number.trim(),
          issuedAt: i.issuedAt ?? null,
          documentId: i.documentId ?? null,
        });
      },
    }),
    removePrecedingInvoice: scopes.global({
      description: "Removes a preceding invoice reference",
      input: RemovePrecedingInvoiceInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        ReferenceNotFoundError: {
          code: "REFERENCE_NOT_FOUND",
          description: "No such reference",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "References are fixed once the invoice is issued",
          );
        const index = state.precedingInvoices.findIndex(
          (p) => p.id === action.input.id,
        );
        if (index < 0) throw new ReferenceNotFoundError("No such reference");
        state.precedingInvoices.splice(index, 1);
      },
    }),
  }),
});
