/**
 * Version 1 of the Integration document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use IntegrationV1 and
 * DocumentOf<typeof IntegrationV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as integrationSetupInputs from "../../v1/modules/setup.js";
import * as integrationLiveInputs from "../../v1/modules/live.js";
import * as integrationBackfillInputs from "../../v1/modules/backfill.js";
import * as integrationReconcilerInputs from "../../v1/modules/reconciler.js";
import * as integrationLifecycleInputs from "../../v1/modules/lifecycle.js";

export const integrationDocumentType = "sektar/integration";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type IntegrationState = Mutable<
  SourceOf<typeof declared.IntegrationState>
>;

export type IntegrationGrant = Mutable<
  SourceOf<typeof declared.IntegrationGrant>
>;

export type IntegrationKind = Mutable<
  SourceOf<typeof declared.IntegrationKind>
>;

export type IntegrationIntent = Mutable<
  SourceOf<typeof declared.IntegrationIntent>
>;

export type IntegrationAccess = Mutable<
  SourceOf<typeof declared.IntegrationAccess>
>;

export type IntegrationSource = Mutable<
  SourceOf<typeof declared.IntegrationSource>
>;

export type CalendarSource = Mutable<SourceOf<typeof declared.CalendarSource>>;

export type CalendarRef = Mutable<SourceOf<typeof declared.CalendarRef>>;

export type EmailSource = Mutable<SourceOf<typeof declared.EmailSource>>;

export type TransactionsSource = Mutable<
  SourceOf<typeof declared.TransactionsSource>
>;

export type BankAccountLink = Mutable<
  SourceOf<typeof declared.BankAccountLink>
>;

export type LiveIntent = Mutable<SourceOf<typeof declared.LiveIntent>>;

export type Interval = Mutable<SourceOf<typeof declared.Interval>>;

export type IntervalUnit = Mutable<SourceOf<typeof declared.IntervalUnit>>;

export type BackfillIntent = Mutable<SourceOf<typeof declared.BackfillIntent>>;

export type BackfillBatch = Mutable<SourceOf<typeof declared.BackfillBatch>>;

export type BackfillItem = Mutable<SourceOf<typeof declared.BackfillItem>>;

export type BackfillRequest = Mutable<
  SourceOf<typeof declared.BackfillRequest>
>;

export type DateRangeBackfill = Mutable<
  SourceOf<typeof declared.DateRangeBackfill>
>;

export type BackfillDirection = Mutable<
  SourceOf<typeof declared.BackfillDirection>
>;

export type FolderListBackfill = Mutable<
  SourceOf<typeof declared.FolderListBackfill>
>;

export type IntegrationResources = Mutable<
  SourceOf<typeof declared.IntegrationResources>
>;

export type IntegrationApplied = Mutable<
  SourceOf<typeof declared.IntegrationApplied>
>;

export type IntegrationCheck = Mutable<
  SourceOf<typeof declared.IntegrationCheck>
>;

export type IntegrationIssue = Mutable<
  SourceOf<typeof declared.IntegrationIssue>
>;

export type IssueSeverity = Mutable<SourceOf<typeof declared.IssueSeverity>>;

export type IntegrationCheckRequest = Mutable<
  SourceOf<typeof declared.IntegrationCheckRequest>
>;

export type IntegrationFix = Mutable<SourceOf<typeof declared.IntegrationFix>>;

export type IntegrationRunner = Mutable<
  SourceOf<typeof declared.IntegrationRunner>
>;

export type InitializeInput = InputOf<
  typeof integrationSetupInputs.InitializeInput
>;

export type SetAccessInput = InputOf<
  typeof integrationSetupInputs.SetAccessInput
>;

export type SetConnectionInput = InputOf<
  typeof integrationSetupInputs.SetConnectionInput
>;

export type CalendarRefInput = InputOf<
  typeof integrationSetupInputs.CalendarRefInput
>;

export type SetCalendarSourceInput = InputOf<
  typeof integrationSetupInputs.SetCalendarSourceInput
>;

export type SetEmailSourceInput = InputOf<
  typeof integrationSetupInputs.SetEmailSourceInput
>;

export type BankAccountLinkInput = InputOf<
  typeof integrationSetupInputs.BankAccountLinkInput
>;

export type SetTransactionsSourceInput = InputOf<
  typeof integrationSetupInputs.SetTransactionsSourceInput
>;

export type SetGrantInput = InputOf<
  typeof integrationSetupInputs.SetGrantInput
>;

export type ClearGrantInput = InputOf<
  typeof integrationSetupInputs.ClearGrantInput
>;

export type SetLiveEnabledInput = InputOf<
  typeof integrationLiveInputs.SetLiveEnabledInput
>;

export type SetLiveIntervalInput = InputOf<
  typeof integrationLiveInputs.SetLiveIntervalInput
>;

export type SetBackfillEnabledInput = InputOf<
  typeof integrationBackfillInputs.SetBackfillEnabledInput
>;

export type AddDateRangeBackfillInput = InputOf<
  typeof integrationBackfillInputs.AddDateRangeBackfillInput
>;

export type AttachBackfillInput = InputOf<
  typeof integrationBackfillInputs.AttachBackfillInput
>;

export type RemoveBackfillInput = InputOf<
  typeof integrationBackfillInputs.RemoveBackfillInput
>;

export type RequestCheckInput = InputOf<
  typeof integrationReconcilerInputs.RequestCheckInput
>;

export type RecordRunnerInput = InputOf<
  typeof integrationReconcilerInputs.RecordRunnerInput
>;

export type RecordResourcesInput = InputOf<
  typeof integrationReconcilerInputs.RecordResourcesInput
>;

export type RecordBackfillDocumentInput = InputOf<
  typeof integrationReconcilerInputs.RecordBackfillDocumentInput
>;

export type IntegrationIssueInput = InputOf<
  typeof integrationReconcilerInputs.IntegrationIssueInput
>;

export type IntegrationFixInput = InputOf<
  typeof integrationReconcilerInputs.IntegrationFixInput
>;

export type RecordCheckInput = InputOf<
  typeof integrationReconcilerInputs.RecordCheckInput
>;

export type ArchiveInput = InputOf<
  typeof integrationLifecycleInputs.ArchiveInput
>;

export const IntegrationDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(integrationDocumentType),
});

export const IntegrationPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.IntegrationState.validator,
});

export const IntegrationDocumentSchema = z.object({
  header: IntegrationDocumentHeaderSchema,
  state: IntegrationPHStateSchema,
  initialState: IntegrationPHStateSchema,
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

export function AddDateRangeBackfillInputSchema(): z.ZodObject<
  Properties<AddDateRangeBackfillInput>
> {
  return integrationBackfillInputs.AddDateRangeBackfillInput
    .validator as unknown as z.ZodObject<Properties<AddDateRangeBackfillInput>>;
}

export function ArchiveInputSchema(): z.ZodObject<Properties<ArchiveInput>> {
  return integrationLifecycleInputs.ArchiveInput
    .validator as unknown as z.ZodObject<Properties<ArchiveInput>>;
}

export function AttachBackfillInputSchema(): z.ZodObject<
  Properties<AttachBackfillInput>
> {
  return integrationBackfillInputs.AttachBackfillInput
    .validator as unknown as z.ZodObject<Properties<AttachBackfillInput>>;
}

export function BackfillBatchSchema(): z.ZodObject<Properties<BackfillBatch>> {
  return declared.BackfillBatch.validator as unknown as z.ZodObject<
    Properties<BackfillBatch>
  >;
}

export function BackfillIntentSchema(): z.ZodObject<
  Properties<BackfillIntent>
> {
  return declared.BackfillIntent.validator as unknown as z.ZodObject<
    Properties<BackfillIntent>
  >;
}

export function BackfillItemSchema(): z.ZodObject<Properties<BackfillItem>> {
  return declared.BackfillItem.validator as unknown as z.ZodObject<
    Properties<BackfillItem>
  >;
}

export function BackfillRequestSchema(): z.ZodType<BackfillRequest> {
  return declared.BackfillRequest
    .validator as unknown as z.ZodType<BackfillRequest>;
}

export function BankAccountLinkSchema(): z.ZodObject<
  Properties<BankAccountLink>
> {
  return declared.BankAccountLink.validator as unknown as z.ZodObject<
    Properties<BankAccountLink>
  >;
}

export function BankAccountLinkInputSchema(): z.ZodObject<
  Properties<BankAccountLinkInput>
> {
  return integrationSetupInputs.BankAccountLinkInput
    .validator as unknown as z.ZodObject<Properties<BankAccountLinkInput>>;
}

export function CalendarRefSchema(): z.ZodObject<Properties<CalendarRef>> {
  return declared.CalendarRef.validator as unknown as z.ZodObject<
    Properties<CalendarRef>
  >;
}

export function CalendarRefInputSchema(): z.ZodObject<
  Properties<CalendarRefInput>
> {
  return integrationSetupInputs.CalendarRefInput
    .validator as unknown as z.ZodObject<Properties<CalendarRefInput>>;
}

export function CalendarSourceSchema(): z.ZodObject<
  Properties<CalendarSource>
> {
  return declared.CalendarSource.validator as unknown as z.ZodObject<
    Properties<CalendarSource>
  >;
}

export function ClearGrantInputSchema(): z.ZodObject<
  Properties<ClearGrantInput>
> {
  return integrationSetupInputs.ClearGrantInput
    .validator as unknown as z.ZodObject<Properties<ClearGrantInput>>;
}

export function DateRangeBackfillSchema(): z.ZodObject<
  Properties<DateRangeBackfill>
> {
  return declared.DateRangeBackfill.validator as unknown as z.ZodObject<
    Properties<DateRangeBackfill>
  >;
}

export function EmailSourceSchema(): z.ZodObject<Properties<EmailSource>> {
  return declared.EmailSource.validator as unknown as z.ZodObject<
    Properties<EmailSource>
  >;
}

export function FolderListBackfillSchema(): z.ZodObject<
  Properties<FolderListBackfill>
> {
  return declared.FolderListBackfill.validator as unknown as z.ZodObject<
    Properties<FolderListBackfill>
  >;
}

export function InitializeInputSchema(): z.ZodObject<
  Properties<InitializeInput>
> {
  return integrationSetupInputs.InitializeInput
    .validator as unknown as z.ZodObject<Properties<InitializeInput>>;
}

export function IntegrationAppliedSchema(): z.ZodObject<
  Properties<IntegrationApplied>
> {
  return declared.IntegrationApplied.validator as unknown as z.ZodObject<
    Properties<IntegrationApplied>
  >;
}

export function IntegrationCheckSchema(): z.ZodObject<
  Properties<IntegrationCheck>
> {
  return declared.IntegrationCheck.validator as unknown as z.ZodObject<
    Properties<IntegrationCheck>
  >;
}

export function IntegrationCheckRequestSchema(): z.ZodObject<
  Properties<IntegrationCheckRequest>
> {
  return declared.IntegrationCheckRequest.validator as unknown as z.ZodObject<
    Properties<IntegrationCheckRequest>
  >;
}

export function IntegrationFixSchema(): z.ZodObject<
  Properties<IntegrationFix>
> {
  return declared.IntegrationFix.validator as unknown as z.ZodObject<
    Properties<IntegrationFix>
  >;
}

export function IntegrationFixInputSchema(): z.ZodObject<
  Properties<IntegrationFixInput>
> {
  return integrationReconcilerInputs.IntegrationFixInput
    .validator as unknown as z.ZodObject<Properties<IntegrationFixInput>>;
}

export function IntegrationGrantSchema(): z.ZodObject<
  Properties<IntegrationGrant>
> {
  return declared.IntegrationGrant.validator as unknown as z.ZodObject<
    Properties<IntegrationGrant>
  >;
}

export function IntegrationIntentSchema(): z.ZodObject<
  Properties<IntegrationIntent>
> {
  return declared.IntegrationIntent.validator as unknown as z.ZodObject<
    Properties<IntegrationIntent>
  >;
}

export function IntegrationIssueSchema(): z.ZodObject<
  Properties<IntegrationIssue>
> {
  return declared.IntegrationIssue.validator as unknown as z.ZodObject<
    Properties<IntegrationIssue>
  >;
}

export function IntegrationIssueInputSchema(): z.ZodObject<
  Properties<IntegrationIssueInput>
> {
  return integrationReconcilerInputs.IntegrationIssueInput
    .validator as unknown as z.ZodObject<Properties<IntegrationIssueInput>>;
}

export function IntegrationResourcesSchema(): z.ZodObject<
  Properties<IntegrationResources>
> {
  return declared.IntegrationResources.validator as unknown as z.ZodObject<
    Properties<IntegrationResources>
  >;
}

export function IntegrationRunnerSchema(): z.ZodObject<
  Properties<IntegrationRunner>
> {
  return declared.IntegrationRunner.validator as unknown as z.ZodObject<
    Properties<IntegrationRunner>
  >;
}

export function IntegrationSourceSchema(): z.ZodType<IntegrationSource> {
  return declared.IntegrationSource
    .validator as unknown as z.ZodType<IntegrationSource>;
}

export function IntegrationStateSchema(): z.ZodObject<
  Properties<IntegrationState>
> {
  return declared.IntegrationState.validator as unknown as z.ZodObject<
    Properties<IntegrationState>
  >;
}

export function IntervalSchema(): z.ZodObject<Properties<Interval>> {
  return declared.Interval.validator as unknown as z.ZodObject<
    Properties<Interval>
  >;
}

export function LiveIntentSchema(): z.ZodObject<Properties<LiveIntent>> {
  return declared.LiveIntent.validator as unknown as z.ZodObject<
    Properties<LiveIntent>
  >;
}

export function RecordBackfillDocumentInputSchema(): z.ZodObject<
  Properties<RecordBackfillDocumentInput>
> {
  return integrationReconcilerInputs.RecordBackfillDocumentInput
    .validator as unknown as z.ZodObject<
    Properties<RecordBackfillDocumentInput>
  >;
}

export function RecordCheckInputSchema(): z.ZodObject<
  Properties<RecordCheckInput>
> {
  return integrationReconcilerInputs.RecordCheckInput
    .validator as unknown as z.ZodObject<Properties<RecordCheckInput>>;
}

export function RecordResourcesInputSchema(): z.ZodObject<
  Properties<RecordResourcesInput>
> {
  return integrationReconcilerInputs.RecordResourcesInput
    .validator as unknown as z.ZodObject<Properties<RecordResourcesInput>>;
}

export function RecordRunnerInputSchema(): z.ZodObject<
  Properties<RecordRunnerInput>
> {
  return integrationReconcilerInputs.RecordRunnerInput
    .validator as unknown as z.ZodObject<Properties<RecordRunnerInput>>;
}

export function RemoveBackfillInputSchema(): z.ZodObject<
  Properties<RemoveBackfillInput>
> {
  return integrationBackfillInputs.RemoveBackfillInput
    .validator as unknown as z.ZodObject<Properties<RemoveBackfillInput>>;
}

export function RequestCheckInputSchema(): z.ZodObject<
  Properties<RequestCheckInput>
> {
  return integrationReconcilerInputs.RequestCheckInput
    .validator as unknown as z.ZodObject<Properties<RequestCheckInput>>;
}

export function SetAccessInputSchema(): z.ZodObject<
  Properties<SetAccessInput>
> {
  return integrationSetupInputs.SetAccessInput
    .validator as unknown as z.ZodObject<Properties<SetAccessInput>>;
}

export function SetBackfillEnabledInputSchema(): z.ZodObject<
  Properties<SetBackfillEnabledInput>
> {
  return integrationBackfillInputs.SetBackfillEnabledInput
    .validator as unknown as z.ZodObject<Properties<SetBackfillEnabledInput>>;
}

export function SetCalendarSourceInputSchema(): z.ZodObject<
  Properties<SetCalendarSourceInput>
> {
  return integrationSetupInputs.SetCalendarSourceInput
    .validator as unknown as z.ZodObject<Properties<SetCalendarSourceInput>>;
}

export function SetConnectionInputSchema(): z.ZodObject<
  Properties<SetConnectionInput>
> {
  return integrationSetupInputs.SetConnectionInput
    .validator as unknown as z.ZodObject<Properties<SetConnectionInput>>;
}

export function SetEmailSourceInputSchema(): z.ZodObject<
  Properties<SetEmailSourceInput>
> {
  return integrationSetupInputs.SetEmailSourceInput
    .validator as unknown as z.ZodObject<Properties<SetEmailSourceInput>>;
}

export function SetGrantInputSchema(): z.ZodObject<Properties<SetGrantInput>> {
  return integrationSetupInputs.SetGrantInput
    .validator as unknown as z.ZodObject<Properties<SetGrantInput>>;
}

export function SetLiveEnabledInputSchema(): z.ZodObject<
  Properties<SetLiveEnabledInput>
> {
  return integrationLiveInputs.SetLiveEnabledInput
    .validator as unknown as z.ZodObject<Properties<SetLiveEnabledInput>>;
}

export function SetLiveIntervalInputSchema(): z.ZodObject<
  Properties<SetLiveIntervalInput>
> {
  return integrationLiveInputs.SetLiveIntervalInput
    .validator as unknown as z.ZodObject<Properties<SetLiveIntervalInput>>;
}

export function SetTransactionsSourceInputSchema(): z.ZodObject<
  Properties<SetTransactionsSourceInput>
> {
  return integrationSetupInputs.SetTransactionsSourceInput
    .validator as unknown as z.ZodObject<
    Properties<SetTransactionsSourceInput>
  >;
}

export function TransactionsSourceSchema(): z.ZodObject<
  Properties<TransactionsSource>
> {
  return declared.TransactionsSource.validator as unknown as z.ZodObject<
    Properties<TransactionsSource>
  >;
}

export const BackfillDirectionSchema = declared.BackfillDirection
  .validator as unknown as z.ZodEnum<{ [K in BackfillDirection]: K }>;

export const IntegrationAccessSchema = declared.IntegrationAccess
  .validator as unknown as z.ZodEnum<{ [K in IntegrationAccess]: K }>;

export const IntegrationKindSchema = declared.IntegrationKind
  .validator as unknown as z.ZodEnum<{ [K in IntegrationKind]: K }>;

export const IntervalUnitSchema = declared.IntervalUnit
  .validator as unknown as z.ZodEnum<{ [K in IntervalUnit]: K }>;

export const IssueSeveritySchema = declared.IssueSeverity
  .validator as unknown as z.ZodEnum<{ [K in IssueSeverity]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
