/**
 * Version 1 of the Bank Account document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use BankAccountV1 and
 * DocumentOf<typeof BankAccountV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as bankAccountAccountInputs from "../../v1/modules/account.js";
import * as bankAccountFeedInputs from "../../v1/modules/feed.js";

export const bankAccountDocumentType = "sektar/bank-account";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type BankAccountState = Mutable<
  SourceOf<typeof declared.BankAccountState>
>;

export type BankBalance = Mutable<SourceOf<typeof declared.BankBalance>>;

export type Transaction = Mutable<SourceOf<typeof declared.Transaction>>;

export type AccountKind = Mutable<SourceOf<typeof declared.AccountKind>>;

export type MatchKind = Mutable<SourceOf<typeof declared.MatchKind>>;

export type TransactionStatus = Mutable<
  SourceOf<typeof declared.TransactionStatus>
>;

export type TransactionCategory = Mutable<
  SourceOf<typeof declared.TransactionCategory>
>;

export type SetAccountDetailsInput = InputOf<
  typeof bankAccountAccountInputs.SetAccountDetailsInput
>;

export type CorrectCurrencyInput = InputOf<
  typeof bankAccountAccountInputs.CorrectCurrencyInput
>;

export type RecordBankBalanceInput = InputOf<
  typeof bankAccountAccountInputs.RecordBankBalanceInput
>;

export type ImportTransactionsInput = InputOf<
  typeof bankAccountFeedInputs.ImportTransactionsInput
>;

export type ImportedTransactionInput = InputOf<
  typeof bankAccountFeedInputs.ImportedTransactionInput
>;

export type CategorizeTransactionInput = InputOf<
  typeof bankAccountFeedInputs.CategorizeTransactionInput
>;

export type MatchTransactionInput = InputOf<
  typeof bankAccountFeedInputs.MatchTransactionInput
>;

export type UnmatchTransactionInput = InputOf<
  typeof bankAccountFeedInputs.UnmatchTransactionInput
>;

export type ExcludeTransactionInput = InputOf<
  typeof bankAccountFeedInputs.ExcludeTransactionInput
>;

export type RemovePendingTransactionsInput = InputOf<
  typeof bankAccountFeedInputs.RemovePendingTransactionsInput
>;

export const BankAccountDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(bankAccountDocumentType),
});

export const BankAccountPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.BankAccountState.validator,
});

export const BankAccountDocumentSchema = z.object({
  header: BankAccountDocumentHeaderSchema,
  state: BankAccountPHStateSchema,
  initialState: BankAccountPHStateSchema,
});

export type Maybe<T> = T | null | undefined;

export type InputMaybe<T> = T | null | undefined;

export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  Address: { input: `${string}:0x${string}`; output: `${string}:0x${string}` };
  Amount: {
    input: { unit?: string; value?: number };
    output: { unit?: string; value?: number };
  };
  Amount_Crypto: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Currency: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Fiat: {
    input: { unit: string; value: number };
    output: { unit: string; value: number };
  };
  Amount_Money: { input: number; output: number };
  Amount_Percentage: { input: number; output: number };
  Amount_Tokens: { input: number; output: number };
  AttachmentRef: {
    input: `attachment://v${number}:${string}`;
    output: `attachment://v${number}:${string}`;
  };
  Currency: { input: string; output: string };
  Date: { input: string; output: string };
  DateTime: { input: string; output: string };
  EmailAddress: { input: string; output: string };
  EthereumAddress: { input: string; output: string };
  OID: { input: string; output: string };
  OLabel: { input: string; output: string };
  PHID: { input: string; output: string };
  URL: { input: string; output: string };
  Unknown: { input: unknown; output: unknown };
  Upload: { input: File; output: File };
};

export function BankAccountStateSchema(): z.ZodObject<
  Properties<BankAccountState>
> {
  return declared.BankAccountState.validator as unknown as z.ZodObject<
    Properties<BankAccountState>
  >;
}

export function BankBalanceSchema(): z.ZodObject<Properties<BankBalance>> {
  return declared.BankBalance.validator as unknown as z.ZodObject<
    Properties<BankBalance>
  >;
}

export function CategorizeTransactionInputSchema(): z.ZodObject<
  Properties<CategorizeTransactionInput>
> {
  return bankAccountFeedInputs.CategorizeTransactionInput
    .validator as unknown as z.ZodObject<
    Properties<CategorizeTransactionInput>
  >;
}

export function CorrectCurrencyInputSchema(): z.ZodObject<
  Properties<CorrectCurrencyInput>
> {
  return bankAccountAccountInputs.CorrectCurrencyInput
    .validator as unknown as z.ZodObject<Properties<CorrectCurrencyInput>>;
}

export function ExcludeTransactionInputSchema(): z.ZodObject<
  Properties<ExcludeTransactionInput>
> {
  return bankAccountFeedInputs.ExcludeTransactionInput
    .validator as unknown as z.ZodObject<Properties<ExcludeTransactionInput>>;
}

export function ImportTransactionsInputSchema(): z.ZodObject<
  Properties<ImportTransactionsInput>
> {
  return bankAccountFeedInputs.ImportTransactionsInput
    .validator as unknown as z.ZodObject<Properties<ImportTransactionsInput>>;
}

export function ImportedTransactionInputSchema(): z.ZodObject<
  Properties<ImportedTransactionInput>
> {
  return bankAccountFeedInputs.ImportedTransactionInput
    .validator as unknown as z.ZodObject<Properties<ImportedTransactionInput>>;
}

export function MatchTransactionInputSchema(): z.ZodObject<
  Properties<MatchTransactionInput>
> {
  return bankAccountFeedInputs.MatchTransactionInput
    .validator as unknown as z.ZodObject<Properties<MatchTransactionInput>>;
}

export function RecordBankBalanceInputSchema(): z.ZodObject<
  Properties<RecordBankBalanceInput>
> {
  return bankAccountAccountInputs.RecordBankBalanceInput
    .validator as unknown as z.ZodObject<Properties<RecordBankBalanceInput>>;
}

export function RemovePendingTransactionsInputSchema(): z.ZodObject<
  Properties<RemovePendingTransactionsInput>
> {
  return bankAccountFeedInputs.RemovePendingTransactionsInput
    .validator as unknown as z.ZodObject<
    Properties<RemovePendingTransactionsInput>
  >;
}

export function SetAccountDetailsInputSchema(): z.ZodObject<
  Properties<SetAccountDetailsInput>
> {
  return bankAccountAccountInputs.SetAccountDetailsInput
    .validator as unknown as z.ZodObject<Properties<SetAccountDetailsInput>>;
}

export function TransactionSchema(): z.ZodObject<Properties<Transaction>> {
  return declared.Transaction.validator as unknown as z.ZodObject<
    Properties<Transaction>
  >;
}

export function UnmatchTransactionInputSchema(): z.ZodObject<
  Properties<UnmatchTransactionInput>
> {
  return bankAccountFeedInputs.UnmatchTransactionInput
    .validator as unknown as z.ZodObject<Properties<UnmatchTransactionInput>>;
}

export const AccountKindSchema = declared.AccountKind
  .validator as unknown as z.ZodEnum<{ [K in AccountKind]: K }>;

export const MatchKindSchema = declared.MatchKind
  .validator as unknown as z.ZodEnum<{ [K in MatchKind]: K }>;

export const TransactionCategorySchema = declared.TransactionCategory
  .validator as unknown as z.ZodEnum<{ [K in TransactionCategory]: K }>;

export const TransactionStatusSchema = declared.TransactionStatus
  .validator as unknown as z.ZodEnum<{ [K in TransactionStatus]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
