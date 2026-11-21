/**
 * The Invoice lines operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  invoiceModel,
  UpdateLineInput as UpdateLineInput2,
  VatCategory,
} from "../definition.js";
import type { InvoiceLine, UpdateLineInput } from "../../compat/v2/schema.js";
import {
  InvalidLineError,
  InvoiceNotDraftError,
  LineNotFoundError,
} from "../errors.js";

import { code, derivePrice, lineProblem, text } from "../rules.js";

export const AddLineInput = ph.input("AddLineInput", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String({ required: true }),
    note: ph.String(),
    quantity: ph.Float({ required: true }),
    unitCode: ph.String(),
    unitPrice: ph.Float({ required: true }),
    vatCategory: ph.ref(VatCategory, { required: true }),
    vatRate: ph.Float({ required: true }),
    category: ph.String(),
    periodStart: ph.DateTime(),
    periodEnd: ph.DateTime(),
    originalAmount: ph.Float(),
    originalCurrency: ph.String(),
    originalRate: ph.Float(),
    originalReference: ph.String(),
    position: ph.Int(),
  },
});

export const RemoveLineInput = ph.input("RemoveLineInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const MoveLineInput = ph.input("MoveLineInput", {
  fields: { id: ph.OID({ required: true }), index: ph.Int({ required: true }) },
});

/** The line an update would produce, without touching the original. */
function updated(line: InvoiceLine, i: UpdateLineInput): InvoiceLine {
  const next: InvoiceLine = {
    ...line,
    period: line.period ? { ...line.period } : null,
    original: line.original ? { ...line.original } : null,
  };
  if (i.description !== undefined && i.description !== null)
    next.description = i.description.trim();
  if (i.note !== undefined) next.note = text(i.note);
  if (i.quantity !== undefined && i.quantity !== null)
    next.quantity = i.quantity;
  if (i.unitCode !== undefined) next.unitCode = code(i.unitCode) ?? "C62";
  if (i.unitPrice !== undefined && i.unitPrice !== null)
    next.unitPrice = i.unitPrice;
  if (i.vatCategory) next.vatCategory = i.vatCategory;
  if (i.vatRate !== undefined && i.vatRate !== null) next.vatRate = i.vatRate;
  if (i.category !== undefined) next.category = text(i.category);
  if (i.periodStart !== undefined || i.periodEnd !== undefined) {
    const start =
      i.periodStart !== undefined
        ? i.periodStart
        : (next.period?.start ?? null);
    const end =
      i.periodEnd !== undefined ? i.periodEnd : (next.period?.end ?? null);
    next.period = start || end ? { start, end } : null;
  }
  if (i.originalAmount === null) {
    next.original = null;
  } else if (
    i.originalAmount !== undefined ||
    i.originalCurrency !== undefined ||
    i.originalRate !== undefined ||
    i.originalReference !== undefined
  ) {
    const amount = i.originalAmount ?? next.original?.amount;
    const currency =
      i.originalCurrency === undefined
        ? next.original?.currency
        : code(i.originalCurrency);
    const rate =
      i.originalRate !== undefined
        ? i.originalRate
        : (next.original?.rate ?? null);
    const reference =
      i.originalReference !== undefined
        ? text(i.originalReference)
        : (next.original?.reference ?? null);
    if (amount === undefined || !currency)
      throw new InvalidLineError(
        "A forward-billed cost needs an amount and a currency",
      );
    next.original = { amount, currency, rate, reference };
  }
  return next;
}

export const invoiceLines = invoiceModel.module("lines", {
  description: "Invoice lines",
  operations: (scopes) => ({
    addLine: scopes.global({
      description: "Adds a line, at the end or at a position",
      input: AddLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        InvalidLineError: {
          code: "INVALID_LINE",
          description:
            "The line breaks a rule: zero quantity, negative price, a VAT rate that does not fit its category, a bad currency",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        if (state.lines.some((l) => l.id === i.id))
          throw new InvalidLineError("The line id is already used");
        const amount = i.originalAmount;
        const originalCurrency = code(i.originalCurrency);
        if (amount !== undefined && amount !== null && !originalCurrency)
          throw new InvalidLineError(
            "A forward-billed cost needs an amount and a currency",
          );
        const line: InvoiceLine = {
          id: i.id,
          description: i.description.trim(),
          note: text(i.note),
          quantity: i.quantity,
          unitCode: code(i.unitCode) ?? "C62",
          unitPrice: i.unitPrice,
          vatCategory: i.vatCategory,
          vatRate: i.vatRate,
          category: text(i.category),
          period:
            i.periodStart || i.periodEnd
              ? { start: i.periodStart ?? null, end: i.periodEnd ?? null }
              : null,
          original:
            amount !== undefined && amount !== null && originalCurrency
              ? {
                  amount,
                  currency: originalCurrency,
                  rate: i.originalRate ?? null,
                  reference: text(i.originalReference),
                }
              : null,
          attachments: [],
        };
        derivePrice(state, line);
        const problem = lineProblem(line);
        if (problem) throw new InvalidLineError(problem);
        const at =
          i.position === undefined || i.position === null
            ? state.lines.length
            : Math.max(0, Math.min(state.lines.length, i.position));
        state.lines.splice(at, 0, line);
      },
    }),
    updateLine: scopes.global({
      description:
        "Changes a line; omitted fields stay, null clears the optional ones",
      input: UpdateLineInput2,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        LineNotFoundError: {
          code: "LINE_NOT_FOUND",
          description: "No such line",
        },
        InvalidLineError: {
          code: "INVALID_LINE",
          description:
            "The line breaks a rule: zero quantity, negative price, a VAT rate that does not fit its category, a bad currency",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        const index = state.lines.findIndex((l) => l.id === action.input.id);
        if (index < 0) throw new LineNotFoundError("No such line");
        const next = updated(state.lines[index], action.input);
        derivePrice(state, next);
        const problem = lineProblem(next);
        if (problem) throw new InvalidLineError(problem);
        state.lines[index] = next;
      },
    }),
    removeLine: scopes.global({
      description: "Removes a line and its attachments",
      input: RemoveLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        LineNotFoundError: {
          code: "LINE_NOT_FOUND",
          description: "No such line",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        const index = state.lines.findIndex((l) => l.id === action.input.id);
        if (index < 0) throw new LineNotFoundError("No such line");
        state.lines.splice(index, 1);
      },
    }),
    moveLine: scopes.global({
      description: "Moves a line to a position",
      input: MoveLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        LineNotFoundError: {
          code: "LINE_NOT_FOUND",
          description: "No such line",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        const index = state.lines.findIndex((l) => l.id === action.input.id);
        if (index < 0) throw new LineNotFoundError("No such line");
        const [line] = state.lines.splice(index, 1);
        const to = Math.max(
          0,
          Math.min(state.lines.length, action.input.index),
        );
        state.lines.splice(to, 0, line);
      },
    }),
  }),
});
