/**
 * Version 1 of the Expense Report document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use ExpenseReportV1 and
 * DocumentOf<typeof ExpenseReportV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as expenseReportItemsInputs from "../../v1/modules/items.js";
import * as expenseReportApprovalInputs from "../../v1/modules/approval.js";

export const expenseReportDocumentType = "sektar/expense-report";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type ExpenseReportState = Mutable<
  SourceOf<typeof declared.ExpenseReportState>
>;

export type Person = Mutable<SourceOf<typeof declared.Person>>;

export type ExpenseItem = Mutable<SourceOf<typeof declared.ExpenseItem>>;

export type ExpenseStatus = Mutable<SourceOf<typeof declared.ExpenseStatus>>;

export type PaidWith = Mutable<SourceOf<typeof declared.PaidWith>>;

export type TransactionCategory = Mutable<
  SourceOf<typeof declared.TransactionCategory>
>;

export type SetReportDetailsInput = InputOf<
  typeof expenseReportItemsInputs.SetReportDetailsInput
>;

export type AddItemInput = InputOf<
  typeof expenseReportItemsInputs.AddItemInput
>;

export type UpdateItemInput = InputOf<
  typeof expenseReportItemsInputs.UpdateItemInput
>;

export type RemoveItemInput = InputOf<
  typeof expenseReportItemsInputs.RemoveItemInput
>;

export type SubmitReportInput = InputOf<
  typeof expenseReportApprovalInputs.SubmitReportInput
>;

export type ApproveReportInput = InputOf<
  typeof expenseReportApprovalInputs.ApproveReportInput
>;

export type RejectReportInput = InputOf<
  typeof expenseReportApprovalInputs.RejectReportInput
>;

export type ReimburseReportInput = InputOf<
  typeof expenseReportApprovalInputs.ReimburseReportInput
>;

export const ExpenseReportDocumentHeaderSchema =
  BaseDocumentHeaderSchema.extend({
    documentType: z.literal(expenseReportDocumentType),
  });

export const ExpenseReportPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.ExpenseReportState.validator,
});

export const ExpenseReportDocumentSchema = z.object({
  header: ExpenseReportDocumentHeaderSchema,
  state: ExpenseReportPHStateSchema,
  initialState: ExpenseReportPHStateSchema,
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

export function AddItemInputSchema(): z.ZodObject<Properties<AddItemInput>> {
  return expenseReportItemsInputs.AddItemInput
    .validator as unknown as z.ZodObject<Properties<AddItemInput>>;
}

export function ApproveReportInputSchema(): z.ZodObject<
  Properties<ApproveReportInput>
> {
  return expenseReportApprovalInputs.ApproveReportInput
    .validator as unknown as z.ZodObject<Properties<ApproveReportInput>>;
}

export function ExpenseItemSchema(): z.ZodObject<Properties<ExpenseItem>> {
  return declared.ExpenseItem.validator as unknown as z.ZodObject<
    Properties<ExpenseItem>
  >;
}

export function ExpenseReportStateSchema(): z.ZodObject<
  Properties<ExpenseReportState>
> {
  return declared.ExpenseReportState.validator as unknown as z.ZodObject<
    Properties<ExpenseReportState>
  >;
}

export function PersonSchema(): z.ZodObject<Properties<Person>> {
  return declared.Person.validator as unknown as z.ZodObject<
    Properties<Person>
  >;
}

export function ReimburseReportInputSchema(): z.ZodObject<
  Properties<ReimburseReportInput>
> {
  return expenseReportApprovalInputs.ReimburseReportInput
    .validator as unknown as z.ZodObject<Properties<ReimburseReportInput>>;
}

export function RejectReportInputSchema(): z.ZodObject<
  Properties<RejectReportInput>
> {
  return expenseReportApprovalInputs.RejectReportInput
    .validator as unknown as z.ZodObject<Properties<RejectReportInput>>;
}

export function RemoveItemInputSchema(): z.ZodObject<
  Properties<RemoveItemInput>
> {
  return expenseReportItemsInputs.RemoveItemInput
    .validator as unknown as z.ZodObject<Properties<RemoveItemInput>>;
}

export function SetReportDetailsInputSchema(): z.ZodObject<
  Properties<SetReportDetailsInput>
> {
  return expenseReportItemsInputs.SetReportDetailsInput
    .validator as unknown as z.ZodObject<Properties<SetReportDetailsInput>>;
}

export function SubmitReportInputSchema(): z.ZodObject<
  Properties<SubmitReportInput>
> {
  return expenseReportApprovalInputs.SubmitReportInput
    .validator as unknown as z.ZodObject<Properties<SubmitReportInput>>;
}

export function UpdateItemInputSchema(): z.ZodObject<
  Properties<UpdateItemInput>
> {
  return expenseReportItemsInputs.UpdateItemInput
    .validator as unknown as z.ZodObject<Properties<UpdateItemInput>>;
}

export const ExpenseStatusSchema = declared.ExpenseStatus
  .validator as unknown as z.ZodEnum<{ [K in ExpenseStatus]: K }>;

export const PaidWithSchema = declared.PaidWith
  .validator as unknown as z.ZodEnum<{ [K in PaidWith]: K }>;

export const TransactionCategorySchema = declared.TransactionCategory
  .validator as unknown as z.ZodEnum<{ [K in TransactionCategory]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
