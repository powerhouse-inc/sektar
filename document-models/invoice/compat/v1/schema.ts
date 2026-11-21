/**
 * Version 1 of the Invoice document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use InvoiceV1 and
 * DocumentOf<typeof InvoiceV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as invoiceDetailsInputs from "../../v1/modules/details.js";
import * as invoiceLinesInputs from "../../v1/modules/lines.js";
import * as invoiceLifecycleInputs from "../../v1/modules/lifecycle.js";

export const invoiceDocumentType = "sektar/invoice";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type InvoiceState = Mutable<SourceOf<typeof declared.InvoiceState>>;

export type Party = Mutable<SourceOf<typeof declared.Party>>;

export type InvoiceLine = Mutable<SourceOf<typeof declared.InvoiceLine>>;

export type Payment = Mutable<SourceOf<typeof declared.Payment>>;

export type InvoiceDirection = Mutable<
  SourceOf<typeof declared.InvoiceDirection>
>;

export type InvoiceStatus = Mutable<SourceOf<typeof declared.InvoiceStatus>>;

export type PaymentMethod = Mutable<SourceOf<typeof declared.PaymentMethod>>;

export type SetInvoiceDetailsInput = InputOf<
  typeof invoiceDetailsInputs.SetInvoiceDetailsInput
>;

export type AddLineInput = InputOf<typeof invoiceLinesInputs.AddLineInput>;

export type UpdateLineInput = InputOf<
  typeof invoiceLinesInputs.UpdateLineInput
>;

export type RemoveLineInput = InputOf<
  typeof invoiceLinesInputs.RemoveLineInput
>;

export type IssueInvoiceInput = InputOf<
  typeof invoiceLifecycleInputs.IssueInvoiceInput
>;

export type RecordPaymentInput = InputOf<
  typeof invoiceLifecycleInputs.RecordPaymentInput
>;

export type VoidInvoiceInput = InputOf<
  typeof invoiceLifecycleInputs.VoidInvoiceInput
>;

export const InvoiceDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(invoiceDocumentType),
});

export const InvoicePHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.InvoiceState.validator,
});

export const InvoiceDocumentSchema = z.object({
  header: InvoiceDocumentHeaderSchema,
  state: InvoicePHStateSchema,
  initialState: InvoicePHStateSchema,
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

export function AddLineInputSchema(): z.ZodObject<Properties<AddLineInput>> {
  return invoiceLinesInputs.AddLineInput.validator as unknown as z.ZodObject<
    Properties<AddLineInput>
  >;
}

export function InvoiceLineSchema(): z.ZodObject<Properties<InvoiceLine>> {
  return declared.InvoiceLine.validator as unknown as z.ZodObject<
    Properties<InvoiceLine>
  >;
}

export function InvoiceStateSchema(): z.ZodObject<Properties<InvoiceState>> {
  return declared.InvoiceState.validator as unknown as z.ZodObject<
    Properties<InvoiceState>
  >;
}

export function IssueInvoiceInputSchema(): z.ZodObject<
  Properties<IssueInvoiceInput>
> {
  return invoiceLifecycleInputs.IssueInvoiceInput
    .validator as unknown as z.ZodObject<Properties<IssueInvoiceInput>>;
}

export function PartySchema(): z.ZodObject<Properties<Party>> {
  return declared.Party.validator as unknown as z.ZodObject<Properties<Party>>;
}

export function PaymentSchema(): z.ZodObject<Properties<Payment>> {
  return declared.Payment.validator as unknown as z.ZodObject<
    Properties<Payment>
  >;
}

export function RecordPaymentInputSchema(): z.ZodObject<
  Properties<RecordPaymentInput>
> {
  return invoiceLifecycleInputs.RecordPaymentInput
    .validator as unknown as z.ZodObject<Properties<RecordPaymentInput>>;
}

export function RemoveLineInputSchema(): z.ZodObject<
  Properties<RemoveLineInput>
> {
  return invoiceLinesInputs.RemoveLineInput.validator as unknown as z.ZodObject<
    Properties<RemoveLineInput>
  >;
}

export function SetInvoiceDetailsInputSchema(): z.ZodObject<
  Properties<SetInvoiceDetailsInput>
> {
  return invoiceDetailsInputs.SetInvoiceDetailsInput
    .validator as unknown as z.ZodObject<Properties<SetInvoiceDetailsInput>>;
}

export function UpdateLineInputSchema(): z.ZodObject<
  Properties<UpdateLineInput>
> {
  return invoiceLinesInputs.UpdateLineInput.validator as unknown as z.ZodObject<
    Properties<UpdateLineInput>
  >;
}

export function VoidInvoiceInputSchema(): z.ZodObject<
  Properties<VoidInvoiceInput>
> {
  return invoiceLifecycleInputs.VoidInvoiceInput
    .validator as unknown as z.ZodObject<Properties<VoidInvoiceInput>>;
}

export const InvoiceDirectionSchema = declared.InvoiceDirection
  .validator as unknown as z.ZodEnum<{ [K in InvoiceDirection]: K }>;

export const InvoiceStatusSchema = declared.InvoiceStatus
  .validator as unknown as z.ZodEnum<{ [K in InvoiceStatus]: K }>;

export const PaymentMethodSchema = declared.PaymentMethod
  .validator as unknown as z.ZodEnum<{ [K in PaymentMethod]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
