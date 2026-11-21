/**
 * Version 1 of the OriginalSourceQueue document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use OriginalSourceQueueV1 and
 * DocumentOf<typeof OriginalSourceQueueV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as originalSourceQueueDefinitionInputs from "../../v1/modules/definition.js";
import * as originalSourceQueueLifecycleInputs from "../../v1/modules/lifecycle.js";
import * as originalSourceQueueAdvanceInputs from "../../v1/modules/advance.js";
import * as originalSourceQueueCollectionsInputs from "../../v1/modules/collections.js";
import * as originalSourceQueueErrorsInputs from "../../v1/modules/errors.js";
import * as originalSourceQueueMemoryInputs from "../../v1/modules/memory.js";
import * as originalSourceQueueMetaInputs from "../../v1/modules/meta.js";

export const originalSourceQueueDocumentType = "distyra/original-source-queue";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type OsqStatus = Mutable<SourceOf<typeof declared.OSQStatus>>;

export type OsqCollection = Mutable<SourceOf<typeof declared.OSQCollection>>;

export type OsqDateTimeCursor = Mutable<
  SourceOf<typeof declared.OSQDateTimeCursor>
>;

export type OsqNumberCursor = Mutable<
  SourceOf<typeof declared.OSQNumberCursor>
>;

export type OsqCollectionCursor = Mutable<
  SourceOf<typeof declared.OSQCollectionCursor>
>;

export type OsqCursor = Mutable<SourceOf<typeof declared.OSQCursor>>;

export type OsqCursorValue = Mutable<SourceOf<typeof declared.OSQCursorValue>>;

export type OsqError = Mutable<SourceOf<typeof declared.OSQError>>;

export type OsqMemoryEntry = Mutable<SourceOf<typeof declared.OSQMemoryEntry>>;

export type OriginalSourceQueueState = Mutable<
  SourceOf<typeof declared.OriginalSourceQueueState>
>;

export type CreateDateTimeCursorInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.CreateDateTimeCursorInput
>;

export type CreateNumberCursorInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.CreateNumberCursorInput
>;

export type CreateCollectionCursorInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.CreateCollectionCursorInput
>;

export type ReorderCursorsInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.ReorderCursorsInput
>;

export type SetCursorNameInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.SetCursorNameInput
>;

export type CreateCollectionInput = InputOf<
  typeof originalSourceQueueDefinitionInputs.CreateCollectionInput
>;

export type StartInput = InputOf<
  typeof originalSourceQueueLifecycleInputs.StartInput
>;

export type PauseInput = InputOf<
  typeof originalSourceQueueLifecycleInputs.PauseInput
>;

export type UnpauseInput = InputOf<
  typeof originalSourceQueueLifecycleInputs.UnpauseInput
>;

export type ResetInput = InputOf<
  typeof originalSourceQueueLifecycleInputs.ResetInput
>;

export type TerminateInput = InputOf<
  typeof originalSourceQueueLifecycleInputs.TerminateInput
>;

export type ProceedInput = InputOf<
  typeof originalSourceQueueAdvanceInputs.ProceedInput
>;

export type ProceedExpectedCursorValueInput = InputOf<
  typeof originalSourceQueueAdvanceInputs.ProceedExpectedCursorValueInput
>;

export type ProceedWithErrorInput = InputOf<
  typeof originalSourceQueueAdvanceInputs.ProceedWithErrorInput
>;

export type ProceedWithErrorExpectedCursorValueInput = InputOf<
  typeof originalSourceQueueAdvanceInputs.ProceedWithErrorExpectedCursorValueInput
>;

export type AddCollectionValueInput = InputOf<
  typeof originalSourceQueueCollectionsInputs.AddCollectionValueInput
>;

export type ClearCollectionInput = InputOf<
  typeof originalSourceQueueCollectionsInputs.ClearCollectionInput
>;

export type ReportErrorInput = InputOf<
  typeof originalSourceQueueErrorsInputs.ReportErrorInput
>;

export type UpdateMemoryInput = InputOf<
  typeof originalSourceQueueMemoryInputs.UpdateMemoryInput
>;

export type SetDescriptionInput = InputOf<
  typeof originalSourceQueueMetaInputs.SetDescriptionInput
>;

export type SetCursorDescriptionInput = InputOf<
  typeof originalSourceQueueMetaInputs.SetCursorDescriptionInput
>;

export const OriginalSourceQueueDocumentHeaderSchema =
  BaseDocumentHeaderSchema.extend({
    documentType: z.literal(originalSourceQueueDocumentType),
  });

export const OriginalSourceQueuePHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.OriginalSourceQueueState.validator,
});

export const OriginalSourceQueueDocumentSchema = z.object({
  header: OriginalSourceQueueDocumentHeaderSchema,
  state: OriginalSourceQueuePHStateSchema,
  initialState: OriginalSourceQueuePHStateSchema,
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

export function AddCollectionValueInputSchema(): z.ZodObject<
  Properties<AddCollectionValueInput>
> {
  return originalSourceQueueCollectionsInputs.AddCollectionValueInput
    .validator as unknown as z.ZodObject<Properties<AddCollectionValueInput>>;
}

export function ClearCollectionInputSchema(): z.ZodObject<
  Properties<ClearCollectionInput>
> {
  return originalSourceQueueCollectionsInputs.ClearCollectionInput
    .validator as unknown as z.ZodObject<Properties<ClearCollectionInput>>;
}

export function CreateCollectionCursorInputSchema(): z.ZodObject<
  Properties<CreateCollectionCursorInput>
> {
  return originalSourceQueueDefinitionInputs.CreateCollectionCursorInput
    .validator as unknown as z.ZodObject<
    Properties<CreateCollectionCursorInput>
  >;
}

export function CreateCollectionInputSchema(): z.ZodObject<
  Properties<CreateCollectionInput>
> {
  return originalSourceQueueDefinitionInputs.CreateCollectionInput
    .validator as unknown as z.ZodObject<Properties<CreateCollectionInput>>;
}

export function CreateDateTimeCursorInputSchema(): z.ZodObject<
  Properties<CreateDateTimeCursorInput>
> {
  return originalSourceQueueDefinitionInputs.CreateDateTimeCursorInput
    .validator as unknown as z.ZodObject<Properties<CreateDateTimeCursorInput>>;
}

export function CreateNumberCursorInputSchema(): z.ZodObject<
  Properties<CreateNumberCursorInput>
> {
  return originalSourceQueueDefinitionInputs.CreateNumberCursorInput
    .validator as unknown as z.ZodObject<Properties<CreateNumberCursorInput>>;
}

export function OsqCollectionSchema(): z.ZodObject<Properties<OsqCollection>> {
  return declared.OSQCollection.validator as unknown as z.ZodObject<
    Properties<OsqCollection>
  >;
}

export function OsqCollectionCursorSchema(): z.ZodObject<
  Properties<OsqCollectionCursor>
> {
  return declared.OSQCollectionCursor.validator as unknown as z.ZodObject<
    Properties<OsqCollectionCursor>
  >;
}

export function OsqCursorSchema(): z.ZodType<OsqCursor> {
  return declared.OSQCursor.validator as unknown as z.ZodType<OsqCursor>;
}

export function OsqCursorValueSchema(): z.ZodObject<
  Properties<OsqCursorValue>
> {
  return declared.OSQCursorValue.validator as unknown as z.ZodObject<
    Properties<OsqCursorValue>
  >;
}

export function OsqDateTimeCursorSchema(): z.ZodObject<
  Properties<OsqDateTimeCursor>
> {
  return declared.OSQDateTimeCursor.validator as unknown as z.ZodObject<
    Properties<OsqDateTimeCursor>
  >;
}

export function OsqErrorSchema(): z.ZodObject<Properties<OsqError>> {
  return declared.OSQError.validator as unknown as z.ZodObject<
    Properties<OsqError>
  >;
}

export function OsqMemoryEntrySchema(): z.ZodObject<
  Properties<OsqMemoryEntry>
> {
  return declared.OSQMemoryEntry.validator as unknown as z.ZodObject<
    Properties<OsqMemoryEntry>
  >;
}

export function OsqNumberCursorSchema(): z.ZodObject<
  Properties<OsqNumberCursor>
> {
  return declared.OSQNumberCursor.validator as unknown as z.ZodObject<
    Properties<OsqNumberCursor>
  >;
}

export function OriginalSourceQueueStateSchema(): z.ZodObject<
  Properties<OriginalSourceQueueState>
> {
  return declared.OriginalSourceQueueState.validator as unknown as z.ZodObject<
    Properties<OriginalSourceQueueState>
  >;
}

export function PauseInputSchema(): z.ZodObject<Properties<PauseInput>> {
  return originalSourceQueueLifecycleInputs.PauseInput
    .validator as unknown as z.ZodObject<Properties<PauseInput>>;
}

export function ProceedExpectedCursorValueInputSchema(): z.ZodObject<
  Properties<ProceedExpectedCursorValueInput>
> {
  return originalSourceQueueAdvanceInputs.ProceedExpectedCursorValueInput
    .validator as unknown as z.ZodObject<
    Properties<ProceedExpectedCursorValueInput>
  >;
}

export function ProceedInputSchema(): z.ZodObject<Properties<ProceedInput>> {
  return originalSourceQueueAdvanceInputs.ProceedInput
    .validator as unknown as z.ZodObject<Properties<ProceedInput>>;
}

export function ProceedWithErrorExpectedCursorValueInputSchema(): z.ZodObject<
  Properties<ProceedWithErrorExpectedCursorValueInput>
> {
  return originalSourceQueueAdvanceInputs
    .ProceedWithErrorExpectedCursorValueInput
    .validator as unknown as z.ZodObject<
    Properties<ProceedWithErrorExpectedCursorValueInput>
  >;
}

export function ProceedWithErrorInputSchema(): z.ZodObject<
  Properties<ProceedWithErrorInput>
> {
  return originalSourceQueueAdvanceInputs.ProceedWithErrorInput
    .validator as unknown as z.ZodObject<Properties<ProceedWithErrorInput>>;
}

export function ReorderCursorsInputSchema(): z.ZodObject<
  Properties<ReorderCursorsInput>
> {
  return originalSourceQueueDefinitionInputs.ReorderCursorsInput
    .validator as unknown as z.ZodObject<Properties<ReorderCursorsInput>>;
}

export function ReportErrorInputSchema(): z.ZodObject<
  Properties<ReportErrorInput>
> {
  return originalSourceQueueErrorsInputs.ReportErrorInput
    .validator as unknown as z.ZodObject<Properties<ReportErrorInput>>;
}

export function ResetInputSchema(): z.ZodObject<Properties<ResetInput>> {
  return originalSourceQueueLifecycleInputs.ResetInput
    .validator as unknown as z.ZodObject<Properties<ResetInput>>;
}

export function SetCursorDescriptionInputSchema(): z.ZodObject<
  Properties<SetCursorDescriptionInput>
> {
  return originalSourceQueueMetaInputs.SetCursorDescriptionInput
    .validator as unknown as z.ZodObject<Properties<SetCursorDescriptionInput>>;
}

export function SetCursorNameInputSchema(): z.ZodObject<
  Properties<SetCursorNameInput>
> {
  return originalSourceQueueDefinitionInputs.SetCursorNameInput
    .validator as unknown as z.ZodObject<Properties<SetCursorNameInput>>;
}

export function SetDescriptionInputSchema(): z.ZodObject<
  Properties<SetDescriptionInput>
> {
  return originalSourceQueueMetaInputs.SetDescriptionInput
    .validator as unknown as z.ZodObject<Properties<SetDescriptionInput>>;
}

export function StartInputSchema(): z.ZodObject<Properties<StartInput>> {
  return originalSourceQueueLifecycleInputs.StartInput
    .validator as unknown as z.ZodObject<Properties<StartInput>>;
}

export function TerminateInputSchema(): z.ZodObject<
  Properties<TerminateInput>
> {
  return originalSourceQueueLifecycleInputs.TerminateInput
    .validator as unknown as z.ZodObject<Properties<TerminateInput>>;
}

export function UnpauseInputSchema(): z.ZodObject<Properties<UnpauseInput>> {
  return originalSourceQueueLifecycleInputs.UnpauseInput
    .validator as unknown as z.ZodObject<Properties<UnpauseInput>>;
}

export function UpdateMemoryInputSchema(): z.ZodObject<
  Properties<UpdateMemoryInput>
> {
  return originalSourceQueueMemoryInputs.UpdateMemoryInput
    .validator as unknown as z.ZodObject<Properties<UpdateMemoryInput>>;
}

export const OsqStatusSchema = declared.OSQStatus
  .validator as unknown as z.ZodEnum<{ [K in OsqStatus]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
