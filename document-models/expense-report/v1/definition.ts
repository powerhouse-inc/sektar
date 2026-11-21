/**
 * Version 1 of the Expense Report document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const Person = ph.object("Person", {
  fields: { name: ph.String(), email: ph.String() },
});

export const ExpenseStatus = ph.enum("ExpenseStatus", {
  values: ["DRAFT", "SUBMITTED", "APPROVED", "REJECTED", "REIMBURSED"],
});

export const TransactionCategory = ph.enum("TransactionCategory", {
  values: [
    "UNCATEGORIZED",
    "SALES",
    "SUPPLIES",
    "PAYROLL",
    "RENT",
    "SOFTWARE",
    "TRAVEL",
    "MARKETING",
    "TAX",
    "BANK_FEES",
    "TRANSFER",
    "OTHER",
  ],
});

export const PaidWith = ph.enum("PaidWith", {
  values: ["COMPANY_CARD", "PERSONAL", "CASH"],
});

export const ExpenseItem = ph.object("ExpenseItem", {
  fields: {
    id: ph.OID({ required: true }),
    spentAt: ph.DateTime({ required: true }),
    merchant: ph.String({ required: true }),
    category: ph.ref(TransactionCategory, { required: true }),
    amount: ph.Float({ required: true }),
    vatAmount: ph.Float({ required: true }),
    paidWith: ph.ref(PaidWith, { required: true }),
    receiptName: ph.String(),
    note: ph.String(),
    contactId: ph.String(),
  },
});

export const ExpenseReportState = ph.object("ExpenseReportState", {
  fields: {
    title: ph.String(),
    submitter: ph.ref(Person, { required: true }),
    status: ph.ref(ExpenseStatus, { required: true }),
    currency: ph.String({ required: true }),
    items: ph.list(ph.ref(ExpenseItem, { required: true }), { required: true }),
    submittedAt: ph.DateTime(),
    decidedAt: ph.DateTime(),
    decidedBy: ph.String(),
    decisionNote: ph.String(),
    reimbursedAt: ph.DateTime(),
    reimbursementTransactionId: ph.String(),
  },
});

export const expenseReportModel = defineDocumentModel({
  id: "sektar/expense-report",
  name: "Expense Report",
  description:
    "An employee's expense claim: receipts grouped into a report that is submitted, approved and reimbursed.",
  extension: "exp",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: ExpenseReportState,
      initialValue: {
        title: null,
        submitter: {
          name: null,
          email: null,
        },
        status: "DRAFT",
        currency: "EUR",
        items: [],
        submittedAt: null,
        decidedAt: null,
        decidedBy: null,
        decisionNote: null,
        reimbursedAt: null,
        reimbursementTransactionId: null,
      },
    },
  },
});
