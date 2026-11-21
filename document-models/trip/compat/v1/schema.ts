/**
 * Version 1 of the Trip document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use TripV1 and
 * DocumentOf<typeof TripV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as tripTripInputs from "../../v1/modules/trip.js";
import * as tripTransportInputs from "../../v1/modules/transport.js";
import * as tripStaysInputs from "../../v1/modules/stays.js";
import * as tripMealsInputs from "../../v1/modules/meals.js";
import * as tripExtrasInputs from "../../v1/modules/extras.js";
import * as tripDocumentsInputs from "../../v1/modules/documents.js";

export const tripDocumentType = "sektar/trip";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type TripState = Mutable<SourceOf<typeof declared.TripState>>;

export type TripPurposeKind = Mutable<
  SourceOf<typeof declared.TripPurposeKind>
>;

export type TripStatus = Mutable<SourceOf<typeof declared.TripStatus>>;

export type TripTraveler = Mutable<SourceOf<typeof declared.TripTraveler>>;

export type TripDestination = Mutable<
  SourceOf<typeof declared.TripDestination>
>;

export type TripBilling = Mutable<SourceOf<typeof declared.TripBilling>>;

export type TripCost = Mutable<SourceOf<typeof declared.TripCost>>;

export type TripInvoiceLink = Mutable<
  SourceOf<typeof declared.TripInvoiceLink>
>;

export type TripTransportMode = Mutable<
  SourceOf<typeof declared.TripTransportMode>
>;

export type TripTransport = Mutable<SourceOf<typeof declared.TripTransport>>;

export type TripStay = Mutable<SourceOf<typeof declared.TripStay>>;

export type TripMealKind = Mutable<SourceOf<typeof declared.TripMealKind>>;

export type TripMeal = Mutable<SourceOf<typeof declared.TripMeal>>;

export type TripExtraKind = Mutable<SourceOf<typeof declared.TripExtraKind>>;

export type TripExtra = Mutable<SourceOf<typeof declared.TripExtra>>;

export type TripAttachmentRole = Mutable<
  SourceOf<typeof declared.TripAttachmentRole>
>;

export type TripAttachment = Mutable<SourceOf<typeof declared.TripAttachment>>;

export type TripSourceKind = Mutable<SourceOf<typeof declared.TripSourceKind>>;

export type TripSource = Mutable<SourceOf<typeof declared.TripSource>>;

export type SetDetailsInput = InputOf<typeof tripTripInputs.SetDetailsInput>;

export type SetStatusInput = InputOf<typeof tripTripInputs.SetStatusInput>;

export type SetTravelerInput = InputOf<typeof tripTripInputs.SetTravelerInput>;

export type SetBillingInput = InputOf<typeof tripTripInputs.SetBillingInput>;

export type AddDestinationInput = InputOf<
  typeof tripTripInputs.AddDestinationInput
>;

export type UpdateDestinationInput = InputOf<
  typeof tripTripInputs.UpdateDestinationInput
>;

export type RemoveDestinationInput = InputOf<
  typeof tripTripInputs.RemoveDestinationInput
>;

export type AddTransportInput = InputOf<
  typeof tripTransportInputs.AddTransportInput
>;

export type UpdateTransportInput = InputOf<
  typeof tripTransportInputs.UpdateTransportInput
>;

export type RemoveTransportInput = InputOf<
  typeof tripTransportInputs.RemoveTransportInput
>;

export type AddStayInput = InputOf<typeof tripStaysInputs.AddStayInput>;

export type UpdateStayInput = InputOf<typeof tripStaysInputs.UpdateStayInput>;

export type RemoveStayInput = InputOf<typeof tripStaysInputs.RemoveStayInput>;

export type AddMealInput = InputOf<typeof tripMealsInputs.AddMealInput>;

export type UpdateMealInput = InputOf<typeof tripMealsInputs.UpdateMealInput>;

export type RemoveMealInput = InputOf<typeof tripMealsInputs.RemoveMealInput>;

export type AddExtraInput = InputOf<typeof tripExtrasInputs.AddExtraInput>;

export type UpdateExtraInput = InputOf<
  typeof tripExtrasInputs.UpdateExtraInput
>;

export type RemoveExtraInput = InputOf<
  typeof tripExtrasInputs.RemoveExtraInput
>;

export type AddAttachmentInput = InputOf<
  typeof tripDocumentsInputs.AddAttachmentInput
>;

export type RemoveAttachmentInput = InputOf<
  typeof tripDocumentsInputs.RemoveAttachmentInput
>;

export type AddSourceInput = InputOf<typeof tripDocumentsInputs.AddSourceInput>;

export type RemoveSourceInput = InputOf<
  typeof tripDocumentsInputs.RemoveSourceInput
>;

export const TripDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(tripDocumentType),
});

export const TripPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.TripState.validator,
});

export const TripDocumentSchema = z.object({
  header: TripDocumentHeaderSchema,
  state: TripPHStateSchema,
  initialState: TripPHStateSchema,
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
  return tripDocumentsInputs.AddAttachmentInput
    .validator as unknown as z.ZodObject<Properties<AddAttachmentInput>>;
}

export function AddDestinationInputSchema(): z.ZodObject<
  Properties<AddDestinationInput>
> {
  return tripTripInputs.AddDestinationInput.validator as unknown as z.ZodObject<
    Properties<AddDestinationInput>
  >;
}

export function AddExtraInputSchema(): z.ZodObject<Properties<AddExtraInput>> {
  return tripExtrasInputs.AddExtraInput.validator as unknown as z.ZodObject<
    Properties<AddExtraInput>
  >;
}

export function AddMealInputSchema(): z.ZodObject<Properties<AddMealInput>> {
  return tripMealsInputs.AddMealInput.validator as unknown as z.ZodObject<
    Properties<AddMealInput>
  >;
}

export function AddSourceInputSchema(): z.ZodObject<
  Properties<AddSourceInput>
> {
  return tripDocumentsInputs.AddSourceInput.validator as unknown as z.ZodObject<
    Properties<AddSourceInput>
  >;
}

export function AddStayInputSchema(): z.ZodObject<Properties<AddStayInput>> {
  return tripStaysInputs.AddStayInput.validator as unknown as z.ZodObject<
    Properties<AddStayInput>
  >;
}

export function AddTransportInputSchema(): z.ZodObject<
  Properties<AddTransportInput>
> {
  return tripTransportInputs.AddTransportInput
    .validator as unknown as z.ZodObject<Properties<AddTransportInput>>;
}

export function RemoveAttachmentInputSchema(): z.ZodObject<
  Properties<RemoveAttachmentInput>
> {
  return tripDocumentsInputs.RemoveAttachmentInput
    .validator as unknown as z.ZodObject<Properties<RemoveAttachmentInput>>;
}

export function RemoveDestinationInputSchema(): z.ZodObject<
  Properties<RemoveDestinationInput>
> {
  return tripTripInputs.RemoveDestinationInput
    .validator as unknown as z.ZodObject<Properties<RemoveDestinationInput>>;
}

export function RemoveExtraInputSchema(): z.ZodObject<
  Properties<RemoveExtraInput>
> {
  return tripExtrasInputs.RemoveExtraInput.validator as unknown as z.ZodObject<
    Properties<RemoveExtraInput>
  >;
}

export function RemoveMealInputSchema(): z.ZodObject<
  Properties<RemoveMealInput>
> {
  return tripMealsInputs.RemoveMealInput.validator as unknown as z.ZodObject<
    Properties<RemoveMealInput>
  >;
}

export function RemoveSourceInputSchema(): z.ZodObject<
  Properties<RemoveSourceInput>
> {
  return tripDocumentsInputs.RemoveSourceInput
    .validator as unknown as z.ZodObject<Properties<RemoveSourceInput>>;
}

export function RemoveStayInputSchema(): z.ZodObject<
  Properties<RemoveStayInput>
> {
  return tripStaysInputs.RemoveStayInput.validator as unknown as z.ZodObject<
    Properties<RemoveStayInput>
  >;
}

export function RemoveTransportInputSchema(): z.ZodObject<
  Properties<RemoveTransportInput>
> {
  return tripTransportInputs.RemoveTransportInput
    .validator as unknown as z.ZodObject<Properties<RemoveTransportInput>>;
}

export function SetBillingInputSchema(): z.ZodObject<
  Properties<SetBillingInput>
> {
  return tripTripInputs.SetBillingInput.validator as unknown as z.ZodObject<
    Properties<SetBillingInput>
  >;
}

export function SetDetailsInputSchema(): z.ZodObject<
  Properties<SetDetailsInput>
> {
  return tripTripInputs.SetDetailsInput.validator as unknown as z.ZodObject<
    Properties<SetDetailsInput>
  >;
}

export function SetStatusInputSchema(): z.ZodObject<
  Properties<SetStatusInput>
> {
  return tripTripInputs.SetStatusInput.validator as unknown as z.ZodObject<
    Properties<SetStatusInput>
  >;
}

export function SetTravelerInputSchema(): z.ZodObject<
  Properties<SetTravelerInput>
> {
  return tripTripInputs.SetTravelerInput.validator as unknown as z.ZodObject<
    Properties<SetTravelerInput>
  >;
}

export function TripAttachmentSchema(): z.ZodObject<
  Properties<TripAttachment>
> {
  return declared.TripAttachment.validator as unknown as z.ZodObject<
    Properties<TripAttachment>
  >;
}

export function TripBillingSchema(): z.ZodObject<Properties<TripBilling>> {
  return declared.TripBilling.validator as unknown as z.ZodObject<
    Properties<TripBilling>
  >;
}

export function TripCostSchema(): z.ZodObject<Properties<TripCost>> {
  return declared.TripCost.validator as unknown as z.ZodObject<
    Properties<TripCost>
  >;
}

export function TripDestinationSchema(): z.ZodObject<
  Properties<TripDestination>
> {
  return declared.TripDestination.validator as unknown as z.ZodObject<
    Properties<TripDestination>
  >;
}

export function TripExtraSchema(): z.ZodObject<Properties<TripExtra>> {
  return declared.TripExtra.validator as unknown as z.ZodObject<
    Properties<TripExtra>
  >;
}

export function TripInvoiceLinkSchema(): z.ZodObject<
  Properties<TripInvoiceLink>
> {
  return declared.TripInvoiceLink.validator as unknown as z.ZodObject<
    Properties<TripInvoiceLink>
  >;
}

export function TripMealSchema(): z.ZodObject<Properties<TripMeal>> {
  return declared.TripMeal.validator as unknown as z.ZodObject<
    Properties<TripMeal>
  >;
}

export function TripSourceSchema(): z.ZodObject<Properties<TripSource>> {
  return declared.TripSource.validator as unknown as z.ZodObject<
    Properties<TripSource>
  >;
}

export function TripStateSchema(): z.ZodObject<Properties<TripState>> {
  return declared.TripState.validator as unknown as z.ZodObject<
    Properties<TripState>
  >;
}

export function TripStaySchema(): z.ZodObject<Properties<TripStay>> {
  return declared.TripStay.validator as unknown as z.ZodObject<
    Properties<TripStay>
  >;
}

export function TripTransportSchema(): z.ZodObject<Properties<TripTransport>> {
  return declared.TripTransport.validator as unknown as z.ZodObject<
    Properties<TripTransport>
  >;
}

export function TripTravelerSchema(): z.ZodObject<Properties<TripTraveler>> {
  return declared.TripTraveler.validator as unknown as z.ZodObject<
    Properties<TripTraveler>
  >;
}

export function UpdateDestinationInputSchema(): z.ZodObject<
  Properties<UpdateDestinationInput>
> {
  return tripTripInputs.UpdateDestinationInput
    .validator as unknown as z.ZodObject<Properties<UpdateDestinationInput>>;
}

export function UpdateExtraInputSchema(): z.ZodObject<
  Properties<UpdateExtraInput>
> {
  return tripExtrasInputs.UpdateExtraInput.validator as unknown as z.ZodObject<
    Properties<UpdateExtraInput>
  >;
}

export function UpdateMealInputSchema(): z.ZodObject<
  Properties<UpdateMealInput>
> {
  return tripMealsInputs.UpdateMealInput.validator as unknown as z.ZodObject<
    Properties<UpdateMealInput>
  >;
}

export function UpdateStayInputSchema(): z.ZodObject<
  Properties<UpdateStayInput>
> {
  return tripStaysInputs.UpdateStayInput.validator as unknown as z.ZodObject<
    Properties<UpdateStayInput>
  >;
}

export function UpdateTransportInputSchema(): z.ZodObject<
  Properties<UpdateTransportInput>
> {
  return tripTransportInputs.UpdateTransportInput
    .validator as unknown as z.ZodObject<Properties<UpdateTransportInput>>;
}

export const TripAttachmentRoleSchema = declared.TripAttachmentRole
  .validator as unknown as z.ZodEnum<{ [K in TripAttachmentRole]: K }>;

export const TripExtraKindSchema = declared.TripExtraKind
  .validator as unknown as z.ZodEnum<{ [K in TripExtraKind]: K }>;

export const TripMealKindSchema = declared.TripMealKind
  .validator as unknown as z.ZodEnum<{ [K in TripMealKind]: K }>;

export const TripPurposeKindSchema = declared.TripPurposeKind
  .validator as unknown as z.ZodEnum<{ [K in TripPurposeKind]: K }>;

export const TripSourceKindSchema = declared.TripSourceKind
  .validator as unknown as z.ZodEnum<{ [K in TripSourceKind]: K }>;

export const TripStatusSchema = declared.TripStatus
  .validator as unknown as z.ZodEnum<{ [K in TripStatus]: K }>;

export const TripTransportModeSchema = declared.TripTransportMode
  .validator as unknown as z.ZodEnum<{ [K in TripTransportMode]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
