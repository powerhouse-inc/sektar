/**
 * The Invoice lines operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel } from "../definition.js";
import {
  InvalidLineError,
  InvoiceNotDraftError,
  LineNotFoundError,
} from "../errors.js";

export const AddLineInput = ph.input("AddLineInput", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String({ required: true }),
    quantity: ph.Float({ required: true }),
    unitPrice: ph.Float({ required: true }),
    vatRate: ph.Float({ required: true }),
  },
});

export const UpdateLineInput = ph.input("UpdateLineInput", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String(),
    quantity: ph.Float(),
    unitPrice: ph.Float(),
    vatRate: ph.Float(),
  },
});

export const RemoveLineInput = ph.input("RemoveLineInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const invoiceLines = invoiceModel.module("lines", {
  description: "Invoice lines",
  operations: (scopes) => ({
    addLine: scopes.global({
      input: AddLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Lines are locked once issued",
        },
        InvalidLineError: {
          code: "INVALID_LINE",
          description: "The line quantity is not positive",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        if (action.input.quantity <= 0)
          throw new InvalidLineError("Quantity must be positive");
        state.lines.push({
          id: action.input.id,
          description: action.input.description,
          quantity: action.input.quantity,
          unitPrice: action.input.unitPrice,
          vatRate: action.input.vatRate,
        });
      },
    }),
    updateLine: scopes.global({
      input: UpdateLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Lines are locked once issued",
        },
        LineNotFoundError: {
          code: "LINE_NOT_FOUND",
          description: "No line with that id",
        },
        InvalidLineError: {
          code: "INVALID_LINE",
          description: "The line quantity is not positive",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        const line = state.lines.find((l) => l.id === action.input.id);
        if (!line)
          throw new LineNotFoundError(`Line ${action.input.id} not found`);
        if (
          action.input.quantity !== undefined &&
          action.input.quantity !== null
        ) {
          if (action.input.quantity <= 0)
            throw new InvalidLineError("Quantity must be positive");
          line.quantity = action.input.quantity;
        }
        if (
          action.input.description !== undefined &&
          action.input.description !== null
        )
          line.description = action.input.description;
        if (
          action.input.unitPrice !== undefined &&
          action.input.unitPrice !== null
        )
          line.unitPrice = action.input.unitPrice;
        if (action.input.vatRate !== undefined && action.input.vatRate !== null)
          line.vatRate = action.input.vatRate;
      },
    }),
    removeLine: scopes.global({
      input: RemoveLineInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Lines are locked once issued",
        },
        LineNotFoundError: {
          code: "LINE_NOT_FOUND",
          description: "No line with that id",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError("Lines can only change on a draft");
        const index = state.lines.findIndex((l) => l.id === action.input.id);
        if (index === -1)
          throw new LineNotFoundError(`Line ${action.input.id} not found`);
        state.lines.splice(index, 1);
      },
    }),
  }),
});
