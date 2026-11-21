/**
 * Version 1 of the Books Settings document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use BooksSettingsV1 and
 * DocumentOf<typeof BooksSettingsV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as booksSettingsCurrencyInputs from "../../v1/modules/currency.js";

export const booksSettingsDocumentType = "sektar/books-settings";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type BooksSettingsState = Mutable<
  SourceOf<typeof declared.BooksSettingsState>
>;

export type SetBaseCurrencyInput = InputOf<
  typeof booksSettingsCurrencyInputs.SetBaseCurrencyInput
>;

export const BooksSettingsDocumentHeaderSchema =
  BaseDocumentHeaderSchema.extend({
    documentType: z.literal(booksSettingsDocumentType),
  });

export const BooksSettingsPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.BooksSettingsState.validator,
});

export const BooksSettingsDocumentSchema = z.object({
  header: BooksSettingsDocumentHeaderSchema,
  state: BooksSettingsPHStateSchema,
  initialState: BooksSettingsPHStateSchema,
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

export function BooksSettingsStateSchema(): z.ZodObject<
  Properties<BooksSettingsState>
> {
  return declared.BooksSettingsState.validator as unknown as z.ZodObject<
    Properties<BooksSettingsState>
  >;
}

export function SetBaseCurrencyInputSchema(): z.ZodObject<
  Properties<SetBaseCurrencyInput>
> {
  return booksSettingsCurrencyInputs.SetBaseCurrencyInput
    .validator as unknown as z.ZodObject<Properties<SetBaseCurrencyInput>>;
}

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
