/**
 * Version 1 of the Email document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use EmailV1 and
 * DocumentOf<typeof EmailV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as emailMessageInputs from "../../v1/modules/message.js";
import * as emailAttachmentsInputs from "../../v1/modules/attachments.js";
import * as emailTriageInputs from "../../v1/modules/triage.js";

export const emailDocumentType = "sektar/email";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type EmailState = Mutable<SourceOf<typeof declared.EmailState>>;

export type MailAccount = Mutable<SourceOf<typeof declared.MailAccount>>;

export type Mailbox = Mutable<SourceOf<typeof declared.Mailbox>>;

export type EmailHeader = Mutable<SourceOf<typeof declared.EmailHeader>>;

export type EmailAttachment = Mutable<
  SourceOf<typeof declared.EmailAttachment>
>;

export type EmailStatus = Mutable<SourceOf<typeof declared.EmailStatus>>;

export type SetAccountInput = InputOf<
  typeof emailMessageInputs.SetAccountInput
>;

export type CaptureMessageInput = InputOf<
  typeof emailMessageInputs.CaptureMessageInput
>;

export type CapturedMailboxInput = InputOf<
  typeof emailMessageInputs.CapturedMailboxInput
>;

export type CapturedHeaderInput = InputOf<
  typeof emailMessageInputs.CapturedHeaderInput
>;

export type SetNotesInput = InputOf<typeof emailMessageInputs.SetNotesInput>;

export type AddAttachmentInput = InputOf<
  typeof emailAttachmentsInputs.AddAttachmentInput
>;

export type RemoveAttachmentInput = InputOf<
  typeof emailAttachmentsInputs.RemoveAttachmentInput
>;

export type MarkReadInput = InputOf<typeof emailTriageInputs.MarkReadInput>;

export type MarkUnreadInput = InputOf<typeof emailTriageInputs.MarkUnreadInput>;

export type SetFlaggedInput = InputOf<typeof emailTriageInputs.SetFlaggedInput>;

export type ArchiveInput = InputOf<typeof emailTriageInputs.ArchiveInput>;

export type UnarchiveInput = InputOf<typeof emailTriageInputs.UnarchiveInput>;

export type AddLabelsInput = InputOf<typeof emailTriageInputs.AddLabelsInput>;

export type RemoveLabelsInput = InputOf<
  typeof emailTriageInputs.RemoveLabelsInput
>;

export const EmailDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(emailDocumentType),
});

export const EmailPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.EmailState.validator,
});

export const EmailDocumentSchema = z.object({
  header: EmailDocumentHeaderSchema,
  state: EmailPHStateSchema,
  initialState: EmailPHStateSchema,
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
  return emailAttachmentsInputs.AddAttachmentInput
    .validator as unknown as z.ZodObject<Properties<AddAttachmentInput>>;
}

export function AddLabelsInputSchema(): z.ZodObject<
  Properties<AddLabelsInput>
> {
  return emailTriageInputs.AddLabelsInput.validator as unknown as z.ZodObject<
    Properties<AddLabelsInput>
  >;
}

export function ArchiveInputSchema(): z.ZodObject<Properties<ArchiveInput>> {
  return emailTriageInputs.ArchiveInput.validator as unknown as z.ZodObject<
    Properties<ArchiveInput>
  >;
}

export function CaptureMessageInputSchema(): z.ZodObject<
  Properties<CaptureMessageInput>
> {
  return emailMessageInputs.CaptureMessageInput
    .validator as unknown as z.ZodObject<Properties<CaptureMessageInput>>;
}

export function CapturedHeaderInputSchema(): z.ZodObject<
  Properties<CapturedHeaderInput>
> {
  return emailMessageInputs.CapturedHeaderInput
    .validator as unknown as z.ZodObject<Properties<CapturedHeaderInput>>;
}

export function CapturedMailboxInputSchema(): z.ZodObject<
  Properties<CapturedMailboxInput>
> {
  return emailMessageInputs.CapturedMailboxInput
    .validator as unknown as z.ZodObject<Properties<CapturedMailboxInput>>;
}

export function EmailAttachmentSchema(): z.ZodObject<
  Properties<EmailAttachment>
> {
  return declared.EmailAttachment.validator as unknown as z.ZodObject<
    Properties<EmailAttachment>
  >;
}

export function EmailHeaderSchema(): z.ZodObject<Properties<EmailHeader>> {
  return declared.EmailHeader.validator as unknown as z.ZodObject<
    Properties<EmailHeader>
  >;
}

export function EmailStateSchema(): z.ZodObject<Properties<EmailState>> {
  return declared.EmailState.validator as unknown as z.ZodObject<
    Properties<EmailState>
  >;
}

export function MailAccountSchema(): z.ZodObject<Properties<MailAccount>> {
  return declared.MailAccount.validator as unknown as z.ZodObject<
    Properties<MailAccount>
  >;
}

export function MailboxSchema(): z.ZodObject<Properties<Mailbox>> {
  return declared.Mailbox.validator as unknown as z.ZodObject<
    Properties<Mailbox>
  >;
}

export function MarkReadInputSchema(): z.ZodObject<Properties<MarkReadInput>> {
  return emailTriageInputs.MarkReadInput.validator as unknown as z.ZodObject<
    Properties<MarkReadInput>
  >;
}

export function MarkUnreadInputSchema(): z.ZodObject<
  Properties<MarkUnreadInput>
> {
  return emailTriageInputs.MarkUnreadInput.validator as unknown as z.ZodObject<
    Properties<MarkUnreadInput>
  >;
}

export function RemoveAttachmentInputSchema(): z.ZodObject<
  Properties<RemoveAttachmentInput>
> {
  return emailAttachmentsInputs.RemoveAttachmentInput
    .validator as unknown as z.ZodObject<Properties<RemoveAttachmentInput>>;
}

export function RemoveLabelsInputSchema(): z.ZodObject<
  Properties<RemoveLabelsInput>
> {
  return emailTriageInputs.RemoveLabelsInput
    .validator as unknown as z.ZodObject<Properties<RemoveLabelsInput>>;
}

export function SetAccountInputSchema(): z.ZodObject<
  Properties<SetAccountInput>
> {
  return emailMessageInputs.SetAccountInput.validator as unknown as z.ZodObject<
    Properties<SetAccountInput>
  >;
}

export function SetFlaggedInputSchema(): z.ZodObject<
  Properties<SetFlaggedInput>
> {
  return emailTriageInputs.SetFlaggedInput.validator as unknown as z.ZodObject<
    Properties<SetFlaggedInput>
  >;
}

export function SetNotesInputSchema(): z.ZodObject<Properties<SetNotesInput>> {
  return emailMessageInputs.SetNotesInput.validator as unknown as z.ZodObject<
    Properties<SetNotesInput>
  >;
}

export function UnarchiveInputSchema(): z.ZodObject<
  Properties<UnarchiveInput>
> {
  return emailTriageInputs.UnarchiveInput.validator as unknown as z.ZodObject<
    Properties<UnarchiveInput>
  >;
}

export const EmailStatusSchema = declared.EmailStatus
  .validator as unknown as z.ZodEnum<{ [K in EmailStatus]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
