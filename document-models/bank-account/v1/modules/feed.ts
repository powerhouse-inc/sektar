/**
 * The Bank Account feed operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  bankAccountModel,
  MatchKind,
  TransactionCategory,
} from "../definition.js";

export const ImportedTransactionInput = ph.input("ImportedTransactionInput", {
  fields: {
    id: ph.OID({ required: true }),
    bookedAt: ph.DateTime({ required: true }),
    amount: ph.Float({ required: true }),
    counterparty: ph.String({ required: true }),
    description: ph.String(),
    reference: ph.String(),
    pending: ph.Boolean({
      description: "True: the bank has not booked it yet (status PENDING)",
    }),
  },
});

export const ImportTransactionsInput = ph.input("ImportTransactionsInput", {
  fields: {
    batchId: ph.String({ required: true }),
    importedAt: ph.DateTime({ required: true }),
    transactions: ph.list(
      ph.ref(ImportedTransactionInput, { required: true }),
      { required: true },
    ),
  },
});

export const CategorizeTransactionInput = ph.input(
  "CategorizeTransactionInput",
  {
    fields: {
      id: ph.OID({ required: true }),
      category: ph.ref(TransactionCategory, { required: true }),
      contactId: ph.String(),
    },
  },
);

export const MatchTransactionInput = ph.input("MatchTransactionInput", {
  fields: {
    id: ph.OID({ required: true }),
    documentId: ph.String({ required: true }),
    kind: ph.ref(MatchKind, { required: true }),
  },
});

export const UnmatchTransactionInput = ph.input("UnmatchTransactionInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const ExcludeTransactionInput = ph.input("ExcludeTransactionInput", {
  fields: {
    id: ph.OID({ required: true }),
    excluded: ph.Boolean({ required: true }),
  },
});

export const RemovePendingTransactionsInput = ph.input(
  "RemovePendingTransactionsInput",
  { fields: { ids: ph.list(ph.OID({ required: true }), { required: true }) } },
);

export const bankAccountFeed = bankAccountModel.module("feed", {
  description: "The imported transaction feed",
  operations: (scopes) => ({
    importTransactions: scopes.global({
      input: ImportTransactionsInput,
      errors: {
        EmptyImportError: {
          code: "EMPTY_IMPORT",
          description: "The import batch holds no transactions",
        },
        DuplicateTransactionError: {
          code: "DUPLICATE_TRANSACTION",
          description: "A transaction with the same bank reference exists",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { DuplicateTransactionError, EmptyImportError } },
      ) {
        if (action.input.transactions.length === 0)
          throw new EmptyImportError("Nothing to import");
        const known = new Set(
          state.transactions.map((t) => t.reference).filter((r) => r !== null),
        );
        for (const t of action.input.transactions) {
          if (t.reference && known.has(t.reference)) {
            throw new DuplicateTransactionError(
              `Transaction ${t.reference} was imported before`,
            );
          }
          if (t.reference) known.add(t.reference);
          state.transactions.push({
            id: t.id,
            bookedAt: t.bookedAt,
            amount: t.amount,
            counterparty: t.counterparty,
            description: t.description || null,
            reference: t.reference || null,
            category: "UNCATEGORIZED",
            contactId: null,
            matchedDocumentId: null,
            matchedKind: null,
            status: t.pending ? "PENDING" : "NEW",
            importBatch: action.input.batchId,
          });
        }
        state.lastImportedAt = action.input.importedAt;
      },
    }),
    categorizeTransaction: scopes.global({
      input: CategorizeTransactionInput,
      errors: {
        TransactionNotFoundError: {
          code: "TRANSACTION_NOT_FOUND",
          description: "No transaction with that id",
        },
        TransactionPendingError: {
          code: "TRANSACTION_PENDING",
          description:
            "A pending transaction cannot be reviewed until it is booked",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: { TransactionNotFoundError, TransactionPendingError },
        },
      ) {
        const tx = state.transactions.find((t) => t.id === action.input.id);
        if (!tx)
          throw new TransactionNotFoundError(
            `Transaction ${action.input.id} not found`,
          );
        if (tx.status === "PENDING")
          throw new TransactionPendingError(
            "A pending transaction is reviewed once it is booked",
          );
        tx.category = action.input.category;
        if (action.input.contactId !== undefined)
          tx.contactId = action.input.contactId;
        if (tx.status === "NEW") tx.status = "CATEGORIZED";
      },
    }),
    matchTransaction: scopes.global({
      input: MatchTransactionInput,
      errors: {
        TransactionNotFoundError: {
          code: "TRANSACTION_NOT_FOUND",
          description: "No transaction with that id",
        },
        TransactionExcludedError: {
          code: "TRANSACTION_EXCLUDED",
          description: "The transaction is excluded from bookkeeping",
        },
        TransactionPendingError: {
          code: "TRANSACTION_PENDING",
          description:
            "A pending transaction cannot be reviewed until it is booked",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: {
            TransactionExcludedError,
            TransactionNotFoundError,
            TransactionPendingError,
          },
        },
      ) {
        const tx = state.transactions.find((t) => t.id === action.input.id);
        if (!tx)
          throw new TransactionNotFoundError(
            `Transaction ${action.input.id} not found`,
          );
        if (tx.status === "PENDING")
          throw new TransactionPendingError(
            "A pending transaction is reviewed once it is booked",
          );
        if (tx.status === "EXCLUDED")
          throw new TransactionExcludedError(
            "An excluded transaction cannot be matched",
          );
        tx.matchedDocumentId = action.input.documentId;
        tx.matchedKind = action.input.kind;
        tx.status = "MATCHED";
      },
    }),
    unmatchTransaction: scopes.global({
      input: UnmatchTransactionInput,
      errors: {
        TransactionNotFoundError: {
          code: "TRANSACTION_NOT_FOUND",
          description: "No transaction with that id",
        },
        TransactionPendingError: {
          code: "TRANSACTION_PENDING",
          description:
            "A pending transaction cannot be reviewed until it is booked",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: { TransactionNotFoundError, TransactionPendingError },
        },
      ) {
        const tx = state.transactions.find((t) => t.id === action.input.id);
        if (!tx)
          throw new TransactionNotFoundError(
            `Transaction ${action.input.id} not found`,
          );
        if (tx.status === "PENDING")
          throw new TransactionPendingError(
            "A pending transaction is reviewed once it is booked",
          );
        tx.matchedDocumentId = null;
        tx.matchedKind = null;
        tx.status = tx.category === "UNCATEGORIZED" ? "NEW" : "CATEGORIZED";
      },
    }),
    excludeTransaction: scopes.global({
      input: ExcludeTransactionInput,
      errors: {
        TransactionNotFoundError: {
          code: "TRANSACTION_NOT_FOUND",
          description: "No transaction with that id",
        },
        TransactionPendingError: {
          code: "TRANSACTION_PENDING",
          description:
            "A pending transaction cannot be reviewed until it is booked",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: { TransactionNotFoundError, TransactionPendingError },
        },
      ) {
        const tx = state.transactions.find((t) => t.id === action.input.id);
        if (!tx)
          throw new TransactionNotFoundError(
            `Transaction ${action.input.id} not found`,
          );
        if (tx.status === "PENDING")
          throw new TransactionPendingError(
            "A pending transaction is reviewed once it is booked",
          );
        if (action.input.excluded) {
          tx.matchedDocumentId = null;
          tx.matchedKind = null;
          tx.status = "EXCLUDED";
        } else {
          tx.status = tx.category === "UNCATEGORIZED" ? "NEW" : "CATEGORIZED";
        }
      },
    }),
    removePendingTransactions: scopes.global({
      description:
        "Drops pending transactions the bank no longer reports: booked since (the booked entry arrives on its own) or cancelled. Ids already gone are skipped.",
      input: RemovePendingTransactionsInput,
      errors: {
        NotPendingError: {
          code: "NOT_PENDING",
          description: "Only a pending transaction can be removed",
        },
      },
      reduce(state, _input, { action, errors: { NotPendingError } }) {
        const ids = new Set(action.input.ids);
        for (const tx of state.transactions) {
          if (ids.has(tx.id) && tx.status !== "PENDING") {
            throw new NotPendingError(
              `Transaction ${tx.id} is no longer pending`,
            );
          }
        }
        state.transactions = state.transactions.filter((t) => !ids.has(t.id));
      },
    }),
  }),
});
