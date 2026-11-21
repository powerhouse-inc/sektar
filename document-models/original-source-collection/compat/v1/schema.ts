/**
 * Version 1 of the OriginalSourceCollection document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use OriginalSourceCollectionV1 and
 * DocumentOf<typeof OriginalSourceCollectionV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as originalSourceCollectionCollectionInputs from "../../v1/modules/collection.js";
import * as originalSourceCollectionCaptureInputs from "../../v1/modules/capture.js";
import * as originalSourceCollectionIdentityInputs from "../../v1/modules/identity.js";
import * as originalSourceCollectionClassifyInputs from "../../v1/modules/classify.js";
import * as originalSourceCollectionTasksInputs from "../../v1/modules/tasks.js";

export const originalSourceCollectionDocumentType =
  "distyra/original-source-collection";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type OriginalSourceStatus = Mutable<
  SourceOf<typeof declared.OriginalSourceStatus>
>;

export type ProcessingTaskStatus = Mutable<
  SourceOf<typeof declared.ProcessingTaskStatus>
>;

export type OscProvenance = Mutable<SourceOf<typeof declared.OSCProvenance>>;

export type OscAttachment = Mutable<SourceOf<typeof declared.OSCAttachment>>;

export type OriginalSource = Mutable<SourceOf<typeof declared.OriginalSource>>;

export type ProcessingTask = Mutable<SourceOf<typeof declared.ProcessingTask>>;

export type OscCounts = Mutable<SourceOf<typeof declared.OSCCounts>>;

export type OriginalSourceCollectionState = Mutable<
  SourceOf<typeof declared.OriginalSourceCollectionState>
>;

export type SetTitleInput = InputOf<
  typeof originalSourceCollectionCollectionInputs.SetTitleInput
>;

export type SetDescriptionInput = InputOf<
  typeof originalSourceCollectionCollectionInputs.SetDescriptionInput
>;

export type SetProvenanceInput = InputOf<
  typeof originalSourceCollectionCollectionInputs.SetProvenanceInput
>;

export type DiscardCollectionInput = InputOf<
  typeof originalSourceCollectionCollectionInputs.DiscardCollectionInput
>;

export type RestoreCollectionInput = InputOf<
  typeof originalSourceCollectionCollectionInputs.RestoreCollectionInput
>;

export type CapturedAttachmentInput = InputOf<
  typeof originalSourceCollectionCaptureInputs.CapturedAttachmentInput
>;

export type CaptureSourceInput = InputOf<
  typeof originalSourceCollectionCaptureInputs.CaptureSourceInput
>;

export type AttachToSourceInput = InputOf<
  typeof originalSourceCollectionCaptureInputs.AttachToSourceInput
>;

export type DetachFromSourceInput = InputOf<
  typeof originalSourceCollectionCaptureInputs.DetachFromSourceInput
>;

export type AddSourceReferenceInput = InputOf<
  typeof originalSourceCollectionCaptureInputs.AddSourceReferenceInput
>;

export type AddAliasInput = InputOf<
  typeof originalSourceCollectionIdentityInputs.AddAliasInput
>;

export type RemoveAliasInput = InputOf<
  typeof originalSourceCollectionIdentityInputs.RemoveAliasInput
>;

export type MergeSourcesInput = InputOf<
  typeof originalSourceCollectionIdentityInputs.MergeSourcesInput
>;

export type SplitSourceInput = InputOf<
  typeof originalSourceCollectionIdentityInputs.SplitSourceInput
>;

export type SetSourceTitleInput = InputOf<
  typeof originalSourceCollectionClassifyInputs.SetSourceTitleInput
>;

export type TagSourceInput = InputOf<
  typeof originalSourceCollectionClassifyInputs.TagSourceInput
>;

export type UntagSourceInput = InputOf<
  typeof originalSourceCollectionClassifyInputs.UntagSourceInput
>;

export type SetSourceStatusInput = InputOf<
  typeof originalSourceCollectionClassifyInputs.SetSourceStatusInput
>;

export type DiscardSourceInput = InputOf<
  typeof originalSourceCollectionClassifyInputs.DiscardSourceInput
>;

export type CreateTaskInput = InputOf<
  typeof originalSourceCollectionTasksInputs.CreateTaskInput
>;

export type SetTaskStatusInput = InputOf<
  typeof originalSourceCollectionTasksInputs.SetTaskStatusInput
>;

export type AssignTaskInput = InputOf<
  typeof originalSourceCollectionTasksInputs.AssignTaskInput
>;

export type SetTaskDescriptionInput = InputOf<
  typeof originalSourceCollectionTasksInputs.SetTaskDescriptionInput
>;

export const OriginalSourceCollectionDocumentHeaderSchema =
  BaseDocumentHeaderSchema.extend({
    documentType: z.literal(originalSourceCollectionDocumentType),
  });

export const OriginalSourceCollectionPHStateSchema =
  BaseDocumentStateSchema.extend({
    global: declared.OriginalSourceCollectionState.validator,
  });

export const OriginalSourceCollectionDocumentSchema = z.object({
  header: OriginalSourceCollectionDocumentHeaderSchema,
  state: OriginalSourceCollectionPHStateSchema,
  initialState: OriginalSourceCollectionPHStateSchema,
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

export function AddAliasInputSchema(): z.ZodObject<Properties<AddAliasInput>> {
  return originalSourceCollectionIdentityInputs.AddAliasInput
    .validator as unknown as z.ZodObject<Properties<AddAliasInput>>;
}

export function AddSourceReferenceInputSchema(): z.ZodObject<
  Properties<AddSourceReferenceInput>
> {
  return originalSourceCollectionCaptureInputs.AddSourceReferenceInput
    .validator as unknown as z.ZodObject<Properties<AddSourceReferenceInput>>;
}

export function AssignTaskInputSchema(): z.ZodObject<
  Properties<AssignTaskInput>
> {
  return originalSourceCollectionTasksInputs.AssignTaskInput
    .validator as unknown as z.ZodObject<Properties<AssignTaskInput>>;
}

export function AttachToSourceInputSchema(): z.ZodObject<
  Properties<AttachToSourceInput>
> {
  return originalSourceCollectionCaptureInputs.AttachToSourceInput
    .validator as unknown as z.ZodObject<Properties<AttachToSourceInput>>;
}

export function CaptureSourceInputSchema(): z.ZodObject<
  Properties<CaptureSourceInput>
> {
  return originalSourceCollectionCaptureInputs.CaptureSourceInput
    .validator as unknown as z.ZodObject<Properties<CaptureSourceInput>>;
}

export function CapturedAttachmentInputSchema(): z.ZodObject<
  Properties<CapturedAttachmentInput>
> {
  return originalSourceCollectionCaptureInputs.CapturedAttachmentInput
    .validator as unknown as z.ZodObject<Properties<CapturedAttachmentInput>>;
}

export function CreateTaskInputSchema(): z.ZodObject<
  Properties<CreateTaskInput>
> {
  return originalSourceCollectionTasksInputs.CreateTaskInput
    .validator as unknown as z.ZodObject<Properties<CreateTaskInput>>;
}

export function DetachFromSourceInputSchema(): z.ZodObject<
  Properties<DetachFromSourceInput>
> {
  return originalSourceCollectionCaptureInputs.DetachFromSourceInput
    .validator as unknown as z.ZodObject<Properties<DetachFromSourceInput>>;
}

export function DiscardCollectionInputSchema(): z.ZodObject<
  Properties<DiscardCollectionInput>
> {
  return originalSourceCollectionCollectionInputs.DiscardCollectionInput
    .validator as unknown as z.ZodObject<Properties<DiscardCollectionInput>>;
}

export function DiscardSourceInputSchema(): z.ZodObject<
  Properties<DiscardSourceInput>
> {
  return originalSourceCollectionClassifyInputs.DiscardSourceInput
    .validator as unknown as z.ZodObject<Properties<DiscardSourceInput>>;
}

export function MergeSourcesInputSchema(): z.ZodObject<
  Properties<MergeSourcesInput>
> {
  return originalSourceCollectionIdentityInputs.MergeSourcesInput
    .validator as unknown as z.ZodObject<Properties<MergeSourcesInput>>;
}

export function OscAttachmentSchema(): z.ZodObject<Properties<OscAttachment>> {
  return declared.OSCAttachment.validator as unknown as z.ZodObject<
    Properties<OscAttachment>
  >;
}

export function OscCountsSchema(): z.ZodObject<Properties<OscCounts>> {
  return declared.OSCCounts.validator as unknown as z.ZodObject<
    Properties<OscCounts>
  >;
}

export function OscProvenanceSchema(): z.ZodObject<Properties<OscProvenance>> {
  return declared.OSCProvenance.validator as unknown as z.ZodObject<
    Properties<OscProvenance>
  >;
}

export function OriginalSourceSchema(): z.ZodObject<
  Properties<OriginalSource>
> {
  return declared.OriginalSource.validator as unknown as z.ZodObject<
    Properties<OriginalSource>
  >;
}

export function OriginalSourceCollectionStateSchema(): z.ZodObject<
  Properties<OriginalSourceCollectionState>
> {
  return declared.OriginalSourceCollectionState
    .validator as unknown as z.ZodObject<
    Properties<OriginalSourceCollectionState>
  >;
}

export function ProcessingTaskSchema(): z.ZodObject<
  Properties<ProcessingTask>
> {
  return declared.ProcessingTask.validator as unknown as z.ZodObject<
    Properties<ProcessingTask>
  >;
}

export function RemoveAliasInputSchema(): z.ZodObject<
  Properties<RemoveAliasInput>
> {
  return originalSourceCollectionIdentityInputs.RemoveAliasInput
    .validator as unknown as z.ZodObject<Properties<RemoveAliasInput>>;
}

export function RestoreCollectionInputSchema(): z.ZodObject<
  Properties<RestoreCollectionInput>
> {
  return originalSourceCollectionCollectionInputs.RestoreCollectionInput
    .validator as unknown as z.ZodObject<Properties<RestoreCollectionInput>>;
}

export function SetDescriptionInputSchema(): z.ZodObject<
  Properties<SetDescriptionInput>
> {
  return originalSourceCollectionCollectionInputs.SetDescriptionInput
    .validator as unknown as z.ZodObject<Properties<SetDescriptionInput>>;
}

export function SetProvenanceInputSchema(): z.ZodObject<
  Properties<SetProvenanceInput>
> {
  return originalSourceCollectionCollectionInputs.SetProvenanceInput
    .validator as unknown as z.ZodObject<Properties<SetProvenanceInput>>;
}

export function SetSourceStatusInputSchema(): z.ZodObject<
  Properties<SetSourceStatusInput>
> {
  return originalSourceCollectionClassifyInputs.SetSourceStatusInput
    .validator as unknown as z.ZodObject<Properties<SetSourceStatusInput>>;
}

export function SetSourceTitleInputSchema(): z.ZodObject<
  Properties<SetSourceTitleInput>
> {
  return originalSourceCollectionClassifyInputs.SetSourceTitleInput
    .validator as unknown as z.ZodObject<Properties<SetSourceTitleInput>>;
}

export function SetTaskDescriptionInputSchema(): z.ZodObject<
  Properties<SetTaskDescriptionInput>
> {
  return originalSourceCollectionTasksInputs.SetTaskDescriptionInput
    .validator as unknown as z.ZodObject<Properties<SetTaskDescriptionInput>>;
}

export function SetTaskStatusInputSchema(): z.ZodObject<
  Properties<SetTaskStatusInput>
> {
  return originalSourceCollectionTasksInputs.SetTaskStatusInput
    .validator as unknown as z.ZodObject<Properties<SetTaskStatusInput>>;
}

export function SetTitleInputSchema(): z.ZodObject<Properties<SetTitleInput>> {
  return originalSourceCollectionCollectionInputs.SetTitleInput
    .validator as unknown as z.ZodObject<Properties<SetTitleInput>>;
}

export function SplitSourceInputSchema(): z.ZodObject<
  Properties<SplitSourceInput>
> {
  return originalSourceCollectionIdentityInputs.SplitSourceInput
    .validator as unknown as z.ZodObject<Properties<SplitSourceInput>>;
}

export function TagSourceInputSchema(): z.ZodObject<
  Properties<TagSourceInput>
> {
  return originalSourceCollectionClassifyInputs.TagSourceInput
    .validator as unknown as z.ZodObject<Properties<TagSourceInput>>;
}

export function UntagSourceInputSchema(): z.ZodObject<
  Properties<UntagSourceInput>
> {
  return originalSourceCollectionClassifyInputs.UntagSourceInput
    .validator as unknown as z.ZodObject<Properties<UntagSourceInput>>;
}

export const OriginalSourceStatusSchema = declared.OriginalSourceStatus
  .validator as unknown as z.ZodEnum<{ [K in OriginalSourceStatus]: K }>;

export const ProcessingTaskStatusSchema = declared.ProcessingTaskStatus
  .validator as unknown as z.ZodEnum<{ [K in ProcessingTaskStatus]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
