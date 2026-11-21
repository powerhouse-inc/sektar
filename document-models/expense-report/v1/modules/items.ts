/**
 * The Expense Report items operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  expenseReportModel,
  PaidWith,
  TransactionCategory,
} from "../definition.js";
import {
  InvalidAmountError,
  ItemNotFoundError,
  ReportLockedError,
} from "../errors.js";

export const SetReportDetailsInput = ph.input("SetReportDetailsInput", {
  fields: {
    title: ph.String(),
    submitterName: ph.String(),
    submitterEmail: ph.String(),
    currency: ph.String(),
  },
});

export const AddItemInput = ph.input("AddItemInput", {
  fields: {
    id: ph.OID({ required: true }),
    spentAt: ph.DateTime({ required: true }),
    merchant: ph.String({ required: true }),
    category: ph.ref(TransactionCategory, { required: true }),
    amount: ph.Float({ required: true }),
    vatAmount: ph.Float(),
    paidWith: ph.ref(PaidWith, { required: true }),
    receiptName: ph.String(),
    note: ph.String(),
    contactId: ph.String(),
  },
});

export const UpdateItemInput = ph.input("UpdateItemInput", {
  fields: {
    id: ph.OID({ required: true }),
    spentAt: ph.DateTime(),
    merchant: ph.String(),
    category: ph.ref(TransactionCategory),
    amount: ph.Float(),
    vatAmount: ph.Float(),
    paidWith: ph.ref(PaidWith),
    receiptName: ph.String(),
    note: ph.String(),
    contactId: ph.String(),
  },
});

export const RemoveItemInput = ph.input("RemoveItemInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const expenseReportItems = expenseReportModel.module("items", {
  description: "Receipts on the report",
  operations: (scopes) => ({
    setReportDetails: scopes.global({
      input: SetReportDetailsInput,
      errors: {
        ReportLockedError: {
          code: "REPORT_LOCKED",
          description: "The report is no longer editable",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT" && state.status !== "REJECTED")
          throw new ReportLockedError("The report is submitted");
        if (action.input.title !== undefined) state.title = action.input.title;
        if (action.input.submitterName !== undefined)
          state.submitter.name = action.input.submitterName;
        if (action.input.submitterEmail !== undefined)
          state.submitter.email = action.input.submitterEmail;
        if (
          action.input.currency !== undefined &&
          action.input.currency !== null
        )
          state.currency = action.input.currency;
      },
    }),
    addItem: scopes.global({
      input: AddItemInput,
      errors: {
        ReportLockedError: {
          code: "REPORT_LOCKED",
          description: "The report is no longer editable",
        },
        InvalidAmountError: {
          code: "INVALID_AMOUNT",
          description: "The amount is not positive",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT" && state.status !== "REJECTED")
          throw new ReportLockedError("The report is submitted");
        if (action.input.amount <= 0)
          throw new InvalidAmountError("An expense must be positive");
        state.items.push({
          id: action.input.id,
          spentAt: action.input.spentAt,
          merchant: action.input.merchant,
          category: action.input.category,
          amount: action.input.amount,
          vatAmount: action.input.vatAmount ?? 0,
          paidWith: action.input.paidWith,
          receiptName: action.input.receiptName || null,
          note: action.input.note || null,
          contactId: action.input.contactId || null,
        });
      },
    }),
    updateItem: scopes.global({
      input: UpdateItemInput,
      errors: {
        ReportLockedError: {
          code: "REPORT_LOCKED",
          description: "The report is no longer editable",
        },
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with that id",
        },
        InvalidAmountError: {
          code: "INVALID_AMOUNT",
          description: "The amount is not positive",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT" && state.status !== "REJECTED")
          throw new ReportLockedError("The report is submitted");
        const item = state.items.find((it) => it.id === action.input.id);
        if (!item)
          throw new ItemNotFoundError(`Item ${action.input.id} not found`);
        const i = action.input;
        if (i.amount !== undefined && i.amount !== null) {
          if (i.amount <= 0)
            throw new InvalidAmountError("An expense must be positive");
          item.amount = i.amount;
        }
        if (i.spentAt !== undefined && i.spentAt !== null)
          item.spentAt = i.spentAt;
        if (i.merchant !== undefined && i.merchant !== null)
          item.merchant = i.merchant;
        if (i.category !== undefined && i.category !== null)
          item.category = i.category;
        if (i.vatAmount !== undefined && i.vatAmount !== null)
          item.vatAmount = i.vatAmount;
        if (i.paidWith !== undefined && i.paidWith !== null)
          item.paidWith = i.paidWith;
        if (i.receiptName !== undefined) item.receiptName = i.receiptName;
        if (i.note !== undefined) item.note = i.note;
        if (i.contactId !== undefined) item.contactId = i.contactId;
      },
    }),
    removeItem: scopes.global({
      input: RemoveItemInput,
      errors: {
        ReportLockedError: {
          code: "REPORT_LOCKED",
          description: "The report is no longer editable",
        },
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with that id",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT" && state.status !== "REJECTED")
          throw new ReportLockedError("The report is submitted");
        const index = state.items.findIndex((it) => it.id === action.input.id);
        if (index === -1)
          throw new ItemNotFoundError(`Item ${action.input.id} not found`);
        state.items.splice(index, 1);
      },
    }),
  }),
});
