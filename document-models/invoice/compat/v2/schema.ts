/**
 * Version 2 of the Invoice document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v2/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use InvoiceV2 and
 * DocumentOf<typeof InvoiceV2> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v2/definition.js";
import * as invoiceHeaderInputs from "../../v2/modules/header.js";
import * as invoicePartiesInputs from "../../v2/modules/parties.js";
import * as invoiceCurrencyInputs from "../../v2/modules/currency.js";
import * as invoiceLinesInputs from "../../v2/modules/lines.js";
import * as invoiceVatInputs from "../../v2/modules/vat.js";
import * as invoicePaymentInputs from "../../v2/modules/payment.js";
import * as invoiceAttachmentsInputs from "../../v2/modules/attachments.js";
import * as invoiceLifecycleInputs from "../../v2/modules/lifecycle.js";

export const invoiceDocumentType = "sektar/invoice";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type InvoiceState = Mutable<SourceOf<typeof declared.InvoiceState>>;

export type InvoiceKind = Mutable<SourceOf<typeof declared.InvoiceKind>>;

export type InvoiceDirection = Mutable<
  SourceOf<typeof declared.InvoiceDirection>
>;

export type InvoiceStatus = Mutable<SourceOf<typeof declared.InvoiceStatus>>;

export type InvoicePeriod = Mutable<SourceOf<typeof declared.InvoicePeriod>>;

export type ExchangeRate = Mutable<SourceOf<typeof declared.ExchangeRate>>;

export type InvoiceParty = Mutable<SourceOf<typeof declared.InvoiceParty>>;

export type InvoiceReferences = Mutable<
  SourceOf<typeof declared.InvoiceReferences>
>;

export type PrecedingInvoice = Mutable<
  SourceOf<typeof declared.PrecedingInvoice>
>;

export type VatCategory = Mutable<SourceOf<typeof declared.VatCategory>>;

export type InvoiceLine = Mutable<SourceOf<typeof declared.InvoiceLine>>;

export type OriginalAmount = Mutable<SourceOf<typeof declared.OriginalAmount>>;

export type VatReason = Mutable<SourceOf<typeof declared.VatReason>>;

export type PaymentInstructions = Mutable<
  SourceOf<typeof declared.PaymentInstructions>
>;

export type AttachmentRole = Mutable<SourceOf<typeof declared.AttachmentRole>>;

export type InvoiceAttachment = Mutable<
  SourceOf<typeof declared.InvoiceAttachment>
>;

export type PaymentMethod = Mutable<SourceOf<typeof declared.PaymentMethod>>;

export type Payment = Mutable<SourceOf<typeof declared.Payment>>;

export type SetHeaderInput = InputOf<typeof invoiceHeaderInputs.SetHeaderInput>;

export type AddPrecedingInvoiceInput = InputOf<
  typeof invoiceHeaderInputs.AddPrecedingInvoiceInput
>;

export type RemovePrecedingInvoiceInput = InputOf<
  typeof invoiceHeaderInputs.RemovePrecedingInvoiceInput
>;

export type SetSellerInput = InputOf<
  typeof invoicePartiesInputs.SetSellerInput
>;

export type SetBuyerInput = InputOf<typeof declared.SetBuyerInput>;

export type SetCurrencyInput = InputOf<
  typeof invoiceCurrencyInputs.SetCurrencyInput
>;

export type SetExchangeRateInput = InputOf<
  typeof invoiceCurrencyInputs.SetExchangeRateInput
>;

export type RemoveExchangeRateInput = InputOf<
  typeof invoiceCurrencyInputs.RemoveExchangeRateInput
>;

export type AddLineInput = InputOf<typeof invoiceLinesInputs.AddLineInput>;

export type UpdateLineInput = InputOf<typeof declared.UpdateLineInput>;

export type RemoveLineInput = InputOf<
  typeof invoiceLinesInputs.RemoveLineInput
>;

export type MoveLineInput = InputOf<typeof invoiceLinesInputs.MoveLineInput>;

export type SetVatReasonInput = InputOf<
  typeof invoiceVatInputs.SetVatReasonInput
>;

export type RemoveVatReasonInput = InputOf<
  typeof invoiceVatInputs.RemoveVatReasonInput
>;

export type SetPaymentInstructionsInput = InputOf<
  typeof invoicePaymentInputs.SetPaymentInstructionsInput
>;

export type AddAttachmentInput = InputOf<
  typeof invoiceAttachmentsInputs.AddAttachmentInput
>;

export type UpdateAttachmentInput = InputOf<
  typeof invoiceAttachmentsInputs.UpdateAttachmentInput
>;

export type RemoveAttachmentInput = InputOf<
  typeof invoiceAttachmentsInputs.RemoveAttachmentInput
>;

export type MoveAttachmentInput = InputOf<
  typeof invoiceAttachmentsInputs.MoveAttachmentInput
>;

export type IssueInvoiceInput = InputOf<
  typeof invoiceLifecycleInputs.IssueInvoiceInput
>;

export type RecordPaymentInput = InputOf<
  typeof invoiceLifecycleInputs.RecordPaymentInput
>;

export type RemovePaymentInput = InputOf<
  typeof invoiceLifecycleInputs.RemovePaymentInput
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

export function AddAttachmentInputSchema(): z.ZodObject<
  Properties<AddAttachmentInput>
> {
  return invoiceAttachmentsInputs.AddAttachmentInput
    .validator as unknown as z.ZodObject<Properties<AddAttachmentInput>>;
}

export function AddLineInputSchema(): z.ZodObject<Properties<AddLineInput>> {
  return invoiceLinesInputs.AddLineInput.validator as unknown as z.ZodObject<
    Properties<AddLineInput>
  >;
}

export function AddPrecedingInvoiceInputSchema(): z.ZodObject<
  Properties<AddPrecedingInvoiceInput>
> {
  return invoiceHeaderInputs.AddPrecedingInvoiceInput
    .validator as unknown as z.ZodObject<Properties<AddPrecedingInvoiceInput>>;
}

export function ExchangeRateSchema(): z.ZodObject<Properties<ExchangeRate>> {
  return declared.ExchangeRate.validator as unknown as z.ZodObject<
    Properties<ExchangeRate>
  >;
}

export function InvoiceAttachmentSchema(): z.ZodObject<
  Properties<InvoiceAttachment>
> {
  return declared.InvoiceAttachment.validator as unknown as z.ZodObject<
    Properties<InvoiceAttachment>
  >;
}

export function InvoiceLineSchema(): z.ZodObject<Properties<InvoiceLine>> {
  return declared.InvoiceLine.validator as unknown as z.ZodObject<
    Properties<InvoiceLine>
  >;
}

export function InvoicePartySchema(): z.ZodObject<Properties<InvoiceParty>> {
  return declared.InvoiceParty.validator as unknown as z.ZodObject<
    Properties<InvoiceParty>
  >;
}

export function InvoicePeriodSchema(): z.ZodObject<Properties<InvoicePeriod>> {
  return declared.InvoicePeriod.validator as unknown as z.ZodObject<
    Properties<InvoicePeriod>
  >;
}

export function InvoiceReferencesSchema(): z.ZodObject<
  Properties<InvoiceReferences>
> {
  return declared.InvoiceReferences.validator as unknown as z.ZodObject<
    Properties<InvoiceReferences>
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

export function MoveAttachmentInputSchema(): z.ZodObject<
  Properties<MoveAttachmentInput>
> {
  return invoiceAttachmentsInputs.MoveAttachmentInput
    .validator as unknown as z.ZodObject<Properties<MoveAttachmentInput>>;
}

export function MoveLineInputSchema(): z.ZodObject<Properties<MoveLineInput>> {
  return invoiceLinesInputs.MoveLineInput.validator as unknown as z.ZodObject<
    Properties<MoveLineInput>
  >;
}

export function OriginalAmountSchema(): z.ZodObject<
  Properties<OriginalAmount>
> {
  return declared.OriginalAmount.validator as unknown as z.ZodObject<
    Properties<OriginalAmount>
  >;
}

export function PaymentSchema(): z.ZodObject<Properties<Payment>> {
  return declared.Payment.validator as unknown as z.ZodObject<
    Properties<Payment>
  >;
}

export function PaymentInstructionsSchema(): z.ZodObject<
  Properties<PaymentInstructions>
> {
  return declared.PaymentInstructions.validator as unknown as z.ZodObject<
    Properties<PaymentInstructions>
  >;
}

export function PrecedingInvoiceSchema(): z.ZodObject<
  Properties<PrecedingInvoice>
> {
  return declared.PrecedingInvoice.validator as unknown as z.ZodObject<
    Properties<PrecedingInvoice>
  >;
}

export function RecordPaymentInputSchema(): z.ZodObject<
  Properties<RecordPaymentInput>
> {
  return invoiceLifecycleInputs.RecordPaymentInput
    .validator as unknown as z.ZodObject<Properties<RecordPaymentInput>>;
}

export function RemoveAttachmentInputSchema(): z.ZodObject<
  Properties<RemoveAttachmentInput>
> {
  return invoiceAttachmentsInputs.RemoveAttachmentInput
    .validator as unknown as z.ZodObject<Properties<RemoveAttachmentInput>>;
}

export function RemoveExchangeRateInputSchema(): z.ZodObject<
  Properties<RemoveExchangeRateInput>
> {
  return invoiceCurrencyInputs.RemoveExchangeRateInput
    .validator as unknown as z.ZodObject<Properties<RemoveExchangeRateInput>>;
}

export function RemoveLineInputSchema(): z.ZodObject<
  Properties<RemoveLineInput>
> {
  return invoiceLinesInputs.RemoveLineInput.validator as unknown as z.ZodObject<
    Properties<RemoveLineInput>
  >;
}

export function RemovePaymentInputSchema(): z.ZodObject<
  Properties<RemovePaymentInput>
> {
  return invoiceLifecycleInputs.RemovePaymentInput
    .validator as unknown as z.ZodObject<Properties<RemovePaymentInput>>;
}

export function RemovePrecedingInvoiceInputSchema(): z.ZodObject<
  Properties<RemovePrecedingInvoiceInput>
> {
  return invoiceHeaderInputs.RemovePrecedingInvoiceInput
    .validator as unknown as z.ZodObject<
    Properties<RemovePrecedingInvoiceInput>
  >;
}

export function RemoveVatReasonInputSchema(): z.ZodObject<
  Properties<RemoveVatReasonInput>
> {
  return invoiceVatInputs.RemoveVatReasonInput
    .validator as unknown as z.ZodObject<Properties<RemoveVatReasonInput>>;
}

export function SetBuyerInputSchema(): z.ZodObject<Properties<SetBuyerInput>> {
  return declared.SetBuyerInput.validator as unknown as z.ZodObject<
    Properties<SetBuyerInput>
  >;
}

export function SetCurrencyInputSchema(): z.ZodObject<
  Properties<SetCurrencyInput>
> {
  return invoiceCurrencyInputs.SetCurrencyInput
    .validator as unknown as z.ZodObject<Properties<SetCurrencyInput>>;
}

export function SetExchangeRateInputSchema(): z.ZodObject<
  Properties<SetExchangeRateInput>
> {
  return invoiceCurrencyInputs.SetExchangeRateInput
    .validator as unknown as z.ZodObject<Properties<SetExchangeRateInput>>;
}

export function SetHeaderInputSchema(): z.ZodObject<
  Properties<SetHeaderInput>
> {
  return invoiceHeaderInputs.SetHeaderInput.validator as unknown as z.ZodObject<
    Properties<SetHeaderInput>
  >;
}

export function SetPaymentInstructionsInputSchema(): z.ZodObject<
  Properties<SetPaymentInstructionsInput>
> {
  return invoicePaymentInputs.SetPaymentInstructionsInput
    .validator as unknown as z.ZodObject<
    Properties<SetPaymentInstructionsInput>
  >;
}

export function SetSellerInputSchema(): z.ZodObject<
  Properties<SetSellerInput>
> {
  return invoicePartiesInputs.SetSellerInput
    .validator as unknown as z.ZodObject<Properties<SetSellerInput>>;
}

export function SetVatReasonInputSchema(): z.ZodObject<
  Properties<SetVatReasonInput>
> {
  return invoiceVatInputs.SetVatReasonInput.validator as unknown as z.ZodObject<
    Properties<SetVatReasonInput>
  >;
}

export function UpdateAttachmentInputSchema(): z.ZodObject<
  Properties<UpdateAttachmentInput>
> {
  return invoiceAttachmentsInputs.UpdateAttachmentInput
    .validator as unknown as z.ZodObject<Properties<UpdateAttachmentInput>>;
}

export function UpdateLineInputSchema(): z.ZodObject<
  Properties<UpdateLineInput>
> {
  return declared.UpdateLineInput.validator as unknown as z.ZodObject<
    Properties<UpdateLineInput>
  >;
}

export function VatReasonSchema(): z.ZodObject<Properties<VatReason>> {
  return declared.VatReason.validator as unknown as z.ZodObject<
    Properties<VatReason>
  >;
}

export function VoidInvoiceInputSchema(): z.ZodObject<
  Properties<VoidInvoiceInput>
> {
  return invoiceLifecycleInputs.VoidInvoiceInput
    .validator as unknown as z.ZodObject<Properties<VoidInvoiceInput>>;
}

export const AttachmentRoleSchema = declared.AttachmentRole
  .validator as unknown as z.ZodEnum<{ [K in AttachmentRole]: K }>;

export const InvoiceDirectionSchema = declared.InvoiceDirection
  .validator as unknown as z.ZodEnum<{ [K in InvoiceDirection]: K }>;

export const InvoiceKindSchema = declared.InvoiceKind
  .validator as unknown as z.ZodEnum<{ [K in InvoiceKind]: K }>;

export const InvoiceStatusSchema = declared.InvoiceStatus
  .validator as unknown as z.ZodEnum<{ [K in InvoiceStatus]: K }>;

export const PaymentMethodSchema = declared.PaymentMethod
  .validator as unknown as z.ZodEnum<{ [K in PaymentMethod]: K }>;

export const VatCategorySchema = declared.VatCategory
  .validator as unknown as z.ZodEnum<{ [K in VatCategory]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
