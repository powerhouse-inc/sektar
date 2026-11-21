/**
 * Version 1 of the Bank Account document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const AccountKind = ph.enum("AccountKind", {
  values: ["CURRENT", "SAVINGS", "CREDIT_CARD"],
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

export const MatchKind = ph.enum("MatchKind", {
  values: ["INVOICE", "EXPENSE"],
});

export const TransactionStatus = ph.enum("TransactionStatus", {
  values: [
    {
      name: "PENDING",
      description:
        "Reported by the bank, not booked yet: shown, not counted, not reviewed; the booked entry replaces it",
    },
    "NEW",
    "CATEGORIZED",
    "MATCHED",
    "EXCLUDED",
  ],
});

export const Transaction = ph.object("Transaction", {
  fields: {
    id: ph.OID({ required: true }),
    bookedAt: ph.DateTime({ required: true }),
    amount: ph.Float({ required: true }),
    counterparty: ph.String({ required: true }),
    description: ph.String(),
    reference: ph.String(),
    category: ph.ref(TransactionCategory, { required: true }),
    contactId: ph.String(),
    matchedDocumentId: ph.String(),
    matchedKind: ph.ref(MatchKind),
    status: ph.ref(TransactionStatus, { required: true }),
    importBatch: ph.String(),
  },
});

export const BankBalance = ph.object("BankBalance", {
  description: "A balance as the bank reported it",
  fields: {
    amount: ph.Float({
      required: true,
      description: "The booked balance, in the account's currency",
    }),
    readAt: ph.DateTime({
      required: true,
      description: "When it was read from the bank",
    }),
    kind: ph.String({
      description:
        "Which balance the bank gave, e.g. ITBD (booked during the day) or CLBD (booked at the last close)",
    }),
  },
});

export const BankAccountState = ph.object("BankAccountState", {
  fields: {
    name: ph.String(),
    institution: ph.String(),
    iban: ph.String(),
    kind: ph.ref(AccountKind, { required: true }),
    currency: ph.String({ required: true }),
    openingBalance: ph.Float({ required: true }),
    transactions: ph.list(ph.ref(Transaction, { required: true }), {
      required: true,
    }),
    lastImportedAt: ph.DateTime(),
    bankBalance: ph.ref(BankBalance, {
      description:
        "The balance the bank last reported for the account; null until it has",
    }),
  },
});

export const bankAccountModel = defineDocumentModel({
  id: "sektar/bank-account",
  name: "Bank Account",
  description:
    "A bank or credit-card account with its imported transaction feed, categorised and matched to invoices and expenses.",
  extension: "bank",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: BankAccountState,
      initialValue: {
        name: null,
        institution: null,
        iban: null,
        kind: "CURRENT",
        currency: "EUR",
        openingBalance: 0,
        transactions: [],
        lastImportedAt: null,
        bankBalance: null,
      },
    },
  },
});
