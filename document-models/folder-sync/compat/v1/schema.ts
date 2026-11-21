/**
 * Version 1 of the Folder Sync document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use FolderSyncV1 and
 * DocumentOf<typeof FolderSyncV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as folderSyncMappingInputs from "../../v1/modules/mapping.js";
import * as folderSyncSyncInputs from "../../v1/modules/sync.js";
import * as folderSyncRunnerInputs from "../../v1/modules/runner.js";

export const folderSyncDocumentType = "sektar/folder-sync";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type FolderSyncState = Mutable<
  SourceOf<typeof declared.FolderSyncState>
>;

export type FolderSyncOptions = Mutable<
  SourceOf<typeof declared.FolderSyncOptions>
>;

export type FolderSyncPull = Mutable<SourceOf<typeof declared.FolderSyncPull>>;

export type FolderSyncRequest = Mutable<
  SourceOf<typeof declared.FolderSyncRequest>
>;

export type FolderSyncHost = Mutable<SourceOf<typeof declared.FolderSyncHost>>;

export type FolderSyncRun = Mutable<SourceOf<typeof declared.FolderSyncRun>>;

export type FolderSyncIssue = Mutable<
  SourceOf<typeof declared.FolderSyncIssue>
>;

export type FolderSyncDirection = Mutable<
  SourceOf<typeof declared.FolderSyncDirection>
>;

export type FolderSyncTrigger = Mutable<
  SourceOf<typeof declared.FolderSyncTrigger>
>;

export type FolderSyncContent = Mutable<
  SourceOf<typeof declared.FolderSyncContent>
>;

export type FolderSyncOtherDocuments = Mutable<
  SourceOf<typeof declared.FolderSyncOtherDocuments>
>;

export type FolderSyncRemovedPolicy = Mutable<
  SourceOf<typeof declared.FolderSyncRemovedPolicy>
>;

export type FolderSyncConflictPolicy = Mutable<
  SourceOf<typeof declared.FolderSyncConflictPolicy>
>;

export type FolderSyncFromDisk = Mutable<
  SourceOf<typeof declared.FolderSyncFromDisk>
>;

export type FolderSyncStatus = Mutable<
  SourceOf<typeof declared.FolderSyncStatus>
>;

export type FolderSyncRunStatus = Mutable<
  SourceOf<typeof declared.FolderSyncRunStatus>
>;

export type FolderSyncIssueKind = Mutable<
  SourceOf<typeof declared.FolderSyncIssueKind>
>;

export type SetTargetInput = InputOf<
  typeof folderSyncMappingInputs.SetTargetInput
>;

export type SetLocalPathInput = InputOf<
  typeof folderSyncMappingInputs.SetLocalPathInput
>;

export type SetOptionsInput = InputOf<
  typeof folderSyncMappingInputs.SetOptionsInput
>;

export type SetEnabledInput = InputOf<
  typeof folderSyncMappingInputs.SetEnabledInput
>;

export type RequestSyncInput = InputOf<
  typeof folderSyncSyncInputs.RequestSyncInput
>;

export type RequestPullInput = InputOf<
  typeof folderSyncSyncInputs.RequestPullInput
>;

export type StartRunInput = InputOf<
  typeof folderSyncRunnerInputs.StartRunInput
>;

export type FinishRunInput = InputOf<
  typeof folderSyncRunnerInputs.FinishRunInput
>;

export type SetIssuesInput = InputOf<
  typeof folderSyncRunnerInputs.SetIssuesInput
>;

export type FolderSyncIssueInput = InputOf<
  typeof folderSyncRunnerInputs.FolderSyncIssueInput
>;

export type ResolveIssueInput = InputOf<
  typeof folderSyncRunnerInputs.ResolveIssueInput
>;

export type CompletePullInput = InputOf<
  typeof folderSyncRunnerInputs.CompletePullInput
>;

export const FolderSyncDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(folderSyncDocumentType),
});

export const FolderSyncPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.FolderSyncState.validator,
});

export const FolderSyncDocumentSchema = z.object({
  header: FolderSyncDocumentHeaderSchema,
  state: FolderSyncPHStateSchema,
  initialState: FolderSyncPHStateSchema,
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

export function CompletePullInputSchema(): z.ZodObject<
  Properties<CompletePullInput>
> {
  return folderSyncRunnerInputs.CompletePullInput
    .validator as unknown as z.ZodObject<Properties<CompletePullInput>>;
}

export function FinishRunInputSchema(): z.ZodObject<
  Properties<FinishRunInput>
> {
  return folderSyncRunnerInputs.FinishRunInput
    .validator as unknown as z.ZodObject<Properties<FinishRunInput>>;
}

export function FolderSyncHostSchema(): z.ZodObject<
  Properties<FolderSyncHost>
> {
  return declared.FolderSyncHost.validator as unknown as z.ZodObject<
    Properties<FolderSyncHost>
  >;
}

export function FolderSyncIssueSchema(): z.ZodObject<
  Properties<FolderSyncIssue>
> {
  return declared.FolderSyncIssue.validator as unknown as z.ZodObject<
    Properties<FolderSyncIssue>
  >;
}

export function FolderSyncIssueInputSchema(): z.ZodObject<
  Properties<FolderSyncIssueInput>
> {
  return folderSyncRunnerInputs.FolderSyncIssueInput
    .validator as unknown as z.ZodObject<Properties<FolderSyncIssueInput>>;
}

export function FolderSyncOptionsSchema(): z.ZodObject<
  Properties<FolderSyncOptions>
> {
  return declared.FolderSyncOptions.validator as unknown as z.ZodObject<
    Properties<FolderSyncOptions>
  >;
}

export function FolderSyncPullSchema(): z.ZodObject<
  Properties<FolderSyncPull>
> {
  return declared.FolderSyncPull.validator as unknown as z.ZodObject<
    Properties<FolderSyncPull>
  >;
}

export function FolderSyncRequestSchema(): z.ZodObject<
  Properties<FolderSyncRequest>
> {
  return declared.FolderSyncRequest.validator as unknown as z.ZodObject<
    Properties<FolderSyncRequest>
  >;
}

export function FolderSyncRunSchema(): z.ZodObject<Properties<FolderSyncRun>> {
  return declared.FolderSyncRun.validator as unknown as z.ZodObject<
    Properties<FolderSyncRun>
  >;
}

export function FolderSyncStateSchema(): z.ZodObject<
  Properties<FolderSyncState>
> {
  return declared.FolderSyncState.validator as unknown as z.ZodObject<
    Properties<FolderSyncState>
  >;
}

export function RequestPullInputSchema(): z.ZodObject<
  Properties<RequestPullInput>
> {
  return folderSyncSyncInputs.RequestPullInput
    .validator as unknown as z.ZodObject<Properties<RequestPullInput>>;
}

export function RequestSyncInputSchema(): z.ZodObject<
  Properties<RequestSyncInput>
> {
  return folderSyncSyncInputs.RequestSyncInput
    .validator as unknown as z.ZodObject<Properties<RequestSyncInput>>;
}

export function ResolveIssueInputSchema(): z.ZodObject<
  Properties<ResolveIssueInput>
> {
  return folderSyncRunnerInputs.ResolveIssueInput
    .validator as unknown as z.ZodObject<Properties<ResolveIssueInput>>;
}

export function SetEnabledInputSchema(): z.ZodObject<
  Properties<SetEnabledInput>
> {
  return folderSyncMappingInputs.SetEnabledInput
    .validator as unknown as z.ZodObject<Properties<SetEnabledInput>>;
}

export function SetIssuesInputSchema(): z.ZodObject<
  Properties<SetIssuesInput>
> {
  return folderSyncRunnerInputs.SetIssuesInput
    .validator as unknown as z.ZodObject<Properties<SetIssuesInput>>;
}

export function SetLocalPathInputSchema(): z.ZodObject<
  Properties<SetLocalPathInput>
> {
  return folderSyncMappingInputs.SetLocalPathInput
    .validator as unknown as z.ZodObject<Properties<SetLocalPathInput>>;
}

export function SetOptionsInputSchema(): z.ZodObject<
  Properties<SetOptionsInput>
> {
  return folderSyncMappingInputs.SetOptionsInput
    .validator as unknown as z.ZodObject<Properties<SetOptionsInput>>;
}

export function SetTargetInputSchema(): z.ZodObject<
  Properties<SetTargetInput>
> {
  return folderSyncMappingInputs.SetTargetInput
    .validator as unknown as z.ZodObject<Properties<SetTargetInput>>;
}

export function StartRunInputSchema(): z.ZodObject<Properties<StartRunInput>> {
  return folderSyncRunnerInputs.StartRunInput
    .validator as unknown as z.ZodObject<Properties<StartRunInput>>;
}

export const FolderSyncConflictPolicySchema = declared.FolderSyncConflictPolicy
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncConflictPolicy]: K }>;

export const FolderSyncContentSchema = declared.FolderSyncContent
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncContent]: K }>;

export const FolderSyncDirectionSchema = declared.FolderSyncDirection
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncDirection]: K }>;

export const FolderSyncFromDiskSchema = declared.FolderSyncFromDisk
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncFromDisk]: K }>;

export const FolderSyncIssueKindSchema = declared.FolderSyncIssueKind
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncIssueKind]: K }>;

export const FolderSyncOtherDocumentsSchema = declared.FolderSyncOtherDocuments
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncOtherDocuments]: K }>;

export const FolderSyncRemovedPolicySchema = declared.FolderSyncRemovedPolicy
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncRemovedPolicy]: K }>;

export const FolderSyncRunStatusSchema = declared.FolderSyncRunStatus
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncRunStatus]: K }>;

export const FolderSyncStatusSchema = declared.FolderSyncStatus
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncStatus]: K }>;

export const FolderSyncTriggerSchema = declared.FolderSyncTrigger
  .validator as unknown as z.ZodEnum<{ [K in FolderSyncTrigger]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
