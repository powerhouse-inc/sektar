/**
 * Version 1 of the File document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use FileV1 and
 * DocumentOf<typeof FileV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as fileContentInputs from "../../v1/modules/content.js";
import * as fileRenditionsInputs from "../../v1/modules/renditions.js";
import * as fileTagsInputs from "../../v1/modules/tags.js";
import * as fileDiskInputs from "../../v1/modules/disk.js";

export const fileDocumentType = "sektar/file";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type FileState = Mutable<SourceOf<typeof declared.FileState>>;

export type FileSourceKind = Mutable<SourceOf<typeof declared.FileSourceKind>>;

export type FileSource = Mutable<SourceOf<typeof declared.FileSource>>;

export type FileRendition = Mutable<SourceOf<typeof declared.FileRendition>>;

export type FileTag = Mutable<SourceOf<typeof declared.FileTag>>;

export type FilePlaceholderChange = Mutable<
  SourceOf<typeof declared.FilePlaceholderChange>
>;

export type FilePlaceholderTarget = Mutable<
  SourceOf<typeof declared.FilePlaceholderTarget>
>;

export type FilePlaceholder = Mutable<
  SourceOf<typeof declared.FilePlaceholder>
>;

export type SetTitleInput = InputOf<typeof fileContentInputs.SetTitleInput>;

export type SetDescriptionInput = InputOf<
  typeof fileContentInputs.SetDescriptionInput
>;

export type SetAttachmentSourceInput = InputOf<
  typeof fileContentInputs.SetAttachmentSourceInput
>;

export type SetDocumentSourceInput = InputOf<
  typeof fileContentInputs.SetDocumentSourceInput
>;

export type ClearSourceInput = InputOf<
  typeof fileContentInputs.ClearSourceInput
>;

export type AddRenditionInput = InputOf<
  typeof fileRenditionsInputs.AddRenditionInput
>;

export type UpdateRenditionInput = InputOf<
  typeof fileRenditionsInputs.UpdateRenditionInput
>;

export type RemoveRenditionInput = InputOf<
  typeof fileRenditionsInputs.RemoveRenditionInput
>;

export type AddTagInput = InputOf<typeof fileTagsInputs.AddTagInput>;

export type UpdateTagInput = InputOf<typeof fileTagsInputs.UpdateTagInput>;

export type RemoveTagInput = InputOf<typeof fileTagsInputs.RemoveTagInput>;

export type SetPlaceholderInput = InputOf<
  typeof fileDiskInputs.SetPlaceholderInput
>;

export type ClearPlaceholderInput = InputOf<
  typeof fileDiskInputs.ClearPlaceholderInput
>;

export type ApplyDiskVersionInput = InputOf<
  typeof fileDiskInputs.ApplyDiskVersionInput
>;

export const FileDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(fileDocumentType),
});

export const FilePHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.FileState.validator,
});

export const FileDocumentSchema = z.object({
  header: FileDocumentHeaderSchema,
  state: FilePHStateSchema,
  initialState: FilePHStateSchema,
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

export function AddRenditionInputSchema(): z.ZodObject<
  Properties<AddRenditionInput>
> {
  return fileRenditionsInputs.AddRenditionInput
    .validator as unknown as z.ZodObject<Properties<AddRenditionInput>>;
}

export function AddTagInputSchema(): z.ZodObject<Properties<AddTagInput>> {
  return fileTagsInputs.AddTagInput.validator as unknown as z.ZodObject<
    Properties<AddTagInput>
  >;
}

export function ApplyDiskVersionInputSchema(): z.ZodObject<
  Properties<ApplyDiskVersionInput>
> {
  return fileDiskInputs.ApplyDiskVersionInput
    .validator as unknown as z.ZodObject<Properties<ApplyDiskVersionInput>>;
}

export function ClearPlaceholderInputSchema(): z.ZodObject<
  Properties<ClearPlaceholderInput>
> {
  return fileDiskInputs.ClearPlaceholderInput
    .validator as unknown as z.ZodObject<Properties<ClearPlaceholderInput>>;
}

export function ClearSourceInputSchema(): z.ZodObject<
  Properties<ClearSourceInput>
> {
  return fileContentInputs.ClearSourceInput.validator as unknown as z.ZodObject<
    Properties<ClearSourceInput>
  >;
}

export function FilePlaceholderSchema(): z.ZodObject<
  Properties<FilePlaceholder>
> {
  return declared.FilePlaceholder.validator as unknown as z.ZodObject<
    Properties<FilePlaceholder>
  >;
}

export function FileRenditionSchema(): z.ZodObject<Properties<FileRendition>> {
  return declared.FileRendition.validator as unknown as z.ZodObject<
    Properties<FileRendition>
  >;
}

export function FileSourceSchema(): z.ZodObject<Properties<FileSource>> {
  return declared.FileSource.validator as unknown as z.ZodObject<
    Properties<FileSource>
  >;
}

export function FileStateSchema(): z.ZodObject<Properties<FileState>> {
  return declared.FileState.validator as unknown as z.ZodObject<
    Properties<FileState>
  >;
}

export function FileTagSchema(): z.ZodObject<Properties<FileTag>> {
  return declared.FileTag.validator as unknown as z.ZodObject<
    Properties<FileTag>
  >;
}

export function RemoveRenditionInputSchema(): z.ZodObject<
  Properties<RemoveRenditionInput>
> {
  return fileRenditionsInputs.RemoveRenditionInput
    .validator as unknown as z.ZodObject<Properties<RemoveRenditionInput>>;
}

export function RemoveTagInputSchema(): z.ZodObject<
  Properties<RemoveTagInput>
> {
  return fileTagsInputs.RemoveTagInput.validator as unknown as z.ZodObject<
    Properties<RemoveTagInput>
  >;
}

export function SetAttachmentSourceInputSchema(): z.ZodObject<
  Properties<SetAttachmentSourceInput>
> {
  return fileContentInputs.SetAttachmentSourceInput
    .validator as unknown as z.ZodObject<Properties<SetAttachmentSourceInput>>;
}

export function SetDescriptionInputSchema(): z.ZodObject<
  Properties<SetDescriptionInput>
> {
  return fileContentInputs.SetDescriptionInput
    .validator as unknown as z.ZodObject<Properties<SetDescriptionInput>>;
}

export function SetDocumentSourceInputSchema(): z.ZodObject<
  Properties<SetDocumentSourceInput>
> {
  return fileContentInputs.SetDocumentSourceInput
    .validator as unknown as z.ZodObject<Properties<SetDocumentSourceInput>>;
}

export function SetPlaceholderInputSchema(): z.ZodObject<
  Properties<SetPlaceholderInput>
> {
  return fileDiskInputs.SetPlaceholderInput.validator as unknown as z.ZodObject<
    Properties<SetPlaceholderInput>
  >;
}

export function SetTitleInputSchema(): z.ZodObject<Properties<SetTitleInput>> {
  return fileContentInputs.SetTitleInput.validator as unknown as z.ZodObject<
    Properties<SetTitleInput>
  >;
}

export function UpdateRenditionInputSchema(): z.ZodObject<
  Properties<UpdateRenditionInput>
> {
  return fileRenditionsInputs.UpdateRenditionInput
    .validator as unknown as z.ZodObject<Properties<UpdateRenditionInput>>;
}

export function UpdateTagInputSchema(): z.ZodObject<
  Properties<UpdateTagInput>
> {
  return fileTagsInputs.UpdateTagInput.validator as unknown as z.ZodObject<
    Properties<UpdateTagInput>
  >;
}

export const FilePlaceholderChangeSchema = declared.FilePlaceholderChange
  .validator as unknown as z.ZodEnum<{ [K in FilePlaceholderChange]: K }>;

export const FilePlaceholderTargetSchema = declared.FilePlaceholderTarget
  .validator as unknown as z.ZodEnum<{ [K in FilePlaceholderTarget]: K }>;

export const FileSourceKindSchema = declared.FileSourceKind
  .validator as unknown as z.ZodEnum<{ [K in FileSourceKind]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
