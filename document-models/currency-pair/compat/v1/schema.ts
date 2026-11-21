/**
 * Version 1 of the Currency Pair document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use CurrencyPairV1 and
 * DocumentOf<typeof CurrencyPairV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as currencyPairPairInputs from "../../v1/modules/pair.js";
import * as currencyPairRatesInputs from "../../v1/modules/rates.js";

export const currencyPairDocumentType = "sektar/currency-pair";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type CurrencyPairState = Mutable<
  SourceOf<typeof declared.CurrencyPairState>
>;

export type RatePoint = Mutable<SourceOf<typeof declared.RatePoint>>;

export type SetPairInput = InputOf<typeof currencyPairPairInputs.SetPairInput>;

export type RecordRatesInput = InputOf<
  typeof currencyPairRatesInputs.RecordRatesInput
>;

export type RecordedRateInput = InputOf<
  typeof currencyPairRatesInputs.RecordedRateInput
>;

export type SetManualRateInput = InputOf<
  typeof currencyPairRatesInputs.SetManualRateInput
>;

export type RemoveRateInput = InputOf<
  typeof currencyPairRatesInputs.RemoveRateInput
>;

export const CurrencyPairDocumentHeaderSchema = BaseDocumentHeaderSchema.extend(
  { documentType: z.literal(currencyPairDocumentType) },
);

export const CurrencyPairPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.CurrencyPairState.validator,
});

export const CurrencyPairDocumentSchema = z.object({
  header: CurrencyPairDocumentHeaderSchema,
  state: CurrencyPairPHStateSchema,
  initialState: CurrencyPairPHStateSchema,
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

export function CurrencyPairStateSchema(): z.ZodObject<
  Properties<CurrencyPairState>
> {
  return declared.CurrencyPairState.validator as unknown as z.ZodObject<
    Properties<CurrencyPairState>
  >;
}

export function RatePointSchema(): z.ZodObject<Properties<RatePoint>> {
  return declared.RatePoint.validator as unknown as z.ZodObject<
    Properties<RatePoint>
  >;
}

export function RecordRatesInputSchema(): z.ZodObject<
  Properties<RecordRatesInput>
> {
  return currencyPairRatesInputs.RecordRatesInput
    .validator as unknown as z.ZodObject<Properties<RecordRatesInput>>;
}

export function RecordedRateInputSchema(): z.ZodObject<
  Properties<RecordedRateInput>
> {
  return currencyPairRatesInputs.RecordedRateInput
    .validator as unknown as z.ZodObject<Properties<RecordedRateInput>>;
}

export function RemoveRateInputSchema(): z.ZodObject<
  Properties<RemoveRateInput>
> {
  return currencyPairRatesInputs.RemoveRateInput
    .validator as unknown as z.ZodObject<Properties<RemoveRateInput>>;
}

export function SetManualRateInputSchema(): z.ZodObject<
  Properties<SetManualRateInput>
> {
  return currencyPairRatesInputs.SetManualRateInput
    .validator as unknown as z.ZodObject<Properties<SetManualRateInput>>;
}

export function SetPairInputSchema(): z.ZodObject<Properties<SetPairInput>> {
  return currencyPairPairInputs.SetPairInput
    .validator as unknown as z.ZodObject<Properties<SetPairInput>>;
}

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
