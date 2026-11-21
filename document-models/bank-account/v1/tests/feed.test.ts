import { generateMock } from "document-model/mock";
import { categorizeTransaction, excludeTransaction, importTransactions, isBankAccountDocument, matchTransaction, reducer, removePendingTransactions, unmatchTransaction, utils } from "../../compat/v1/index.js";
import { CategorizeTransactionInputSchema, ExcludeTransactionInputSchema, ImportTransactionsInputSchema, MatchTransactionInputSchema, RemovePendingTransactionsInputSchema, UnmatchTransactionInputSchema } from "../../compat/v1/schema.js";
import { describe, expect, it } from "vitest";

describe("FeedOperations", () => {
  it("should handle importTransactions operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ImportTransactionsInputSchema());

    const updatedDocument = reducer(document, importTransactions(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "IMPORT_TRANSACTIONS",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle categorizeTransaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(CategorizeTransactionInputSchema());

    const updatedDocument = reducer(document, categorizeTransaction(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "CATEGORIZE_TRANSACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle matchTransaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(MatchTransactionInputSchema());

    const updatedDocument = reducer(document, matchTransaction(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "MATCH_TRANSACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle unmatchTransaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(UnmatchTransactionInputSchema());

    const updatedDocument = reducer(document, unmatchTransaction(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "UNMATCH_TRANSACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle excludeTransaction operation", () => {
    const document = utils.createDocument();
    const input = generateMock(ExcludeTransactionInputSchema());

    const updatedDocument = reducer(document, excludeTransaction(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "EXCLUDE_TRANSACTION",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });

  it("should handle removePendingTransactions operation", () => {
    const document = utils.createDocument();
    const input = generateMock(RemovePendingTransactionsInputSchema());

    const updatedDocument = reducer(document, removePendingTransactions(input));

    expect(isBankAccountDocument(updatedDocument)).toBe(true);
    expect(updatedDocument.operations.global).toHaveLength(1);
    // A rejected operation records its error; give it the state it needs.
    expect(updatedDocument.operations.global[0].error).toBeUndefined();
    expect(updatedDocument.operations.global[0].action.type).toBe(
      "REMOVE_PENDING_TRANSACTIONS",
    );
    expect(updatedDocument.operations.global[0].action.input).toStrictEqual(
      input,
    );
    expect(updatedDocument.operations.global[0].index).toEqual(0);
  });
});
