/**
 * Version 1 of the Integration document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const IntegrationKind = ph.enum("IntegrationKind", {
  values: ["EMAIL", "TRANSACTIONS", "CALENDAR", "TIME_TRACKING"],
});

export const IntegrationAccess = ph.enum("IntegrationAccess", {
  values: [
    {
      name: "READ",
      description: "See, never change: the provider's read-only permissions",
    },
    { name: "READ_WRITE", description: "Also add and change; never delete" },
  ],
});

export const CalendarRef = ph.object("CalendarRef", {
  fields: {
    id: ph.String({
      required: true,
      description: "The provider's calendar id",
    }),
    name: ph.String(),
  },
});

export const CalendarSource = ph.object("CalendarSource", {
  fields: {
    calendars: ph.list(ph.ref(CalendarRef, { required: true }), {
      required: true,
      description: "The calendars picked; empty while allOwned",
    }),
    allOwned: ph.Boolean({
      required: true,
      description:
        "Every calendar the account owns, including ones added later",
    }),
  },
});

export const EmailSource = ph.object("EmailSource", {
  fields: {
    mailbox: ph.String({
      required: true,
      description:
        "The account's name in Sektar, and the Mail drive folder its messages go in, e.g. Personal",
    }),
    address: ph.String({
      description: "The account's address; null until the sign-in names it",
    }),
    folders: ph.list(ph.String({ required: true }), {
      required: true,
      description: "Labels or folders to bring in; empty: all mail",
    }),
  },
});

export const BankAccountLink = ph.object("BankAccountLink", {
  fields: {
    accountId: ph.String({
      required: true,
      description: "The aggregator's account id",
    }),
    accountKey: ph.String({
      required: true,
      description:
        "The aggregator's stable account key, used in transaction references",
    }),
    bankAccountId: ph.PHID({
      required: true,
      description: "The sektar/bank-account document its transactions go in",
    }),
    label: ph.String(),
  },
});

export const TransactionsSource = ph.object("TransactionsSource", {
  fields: {
    bankConnectionId: ph.String({
      required: true,
      description:
        "The aggregator's own id of the bank connection (Distyra: connectionId), e.g. KBC",
    }),
    accounts: ph.list(ph.ref(BankAccountLink, { required: true }), {
      required: true,
      description: "Its accounts, each onto a Sektar bank account",
    }),
  },
});

export const IntegrationSource = ph.union("IntegrationSource", {
  members: [CalendarSource, EmailSource, TransactionsSource],
});

export const IntervalUnit = ph.enum("IntervalUnit", {
  values: ["MINUTES", "HOURS", "DAYS"],
});

export const Interval = ph.object("Interval", {
  fields: {
    value: ph.Int({ required: true }),
    unit: ph.ref(IntervalUnit, { required: true }),
  },
});

export const LiveIntent = ph.object("LiveIntent", {
  fields: {
    enabled: ph.Boolean({
      required: true,
      description: "The Live updates switch",
    }),
    every: ph.ref(Interval, {
      required: true,
      description: "How often to check for what is new",
    }),
  },
});

export const BackfillBatch = ph.object("BackfillBatch", {
  fields: {
    size: ph.Int({ required: true }),
    every: ph.ref(Interval, { required: true }),
  },
});

export const BackfillDirection = ph.enum("BackfillDirection", {
  values: [
    {
      name: "FORWARD",
      description: "From the range's start towards its end: oldest first",
    },
    {
      name: "BACKWARD",
      description: "From the range's end back towards its start: newest first",
    },
  ],
});

export const DateRangeBackfill = ph.object("DateRangeBackfill", {
  fields: {
    from: ph.DateTime({ required: true }),
    to: ph.DateTime({ required: true }),
    stepSeconds: ph.Int({
      required: true,
      description: "The size of one slice",
    }),
    direction: ph.ref(BackfillDirection, {
      description:
        "Which end it starts from; null: BACKWARD, newest first (the queue's own default)",
    }),
  },
});

export const FolderListBackfill = ph.object("FolderListBackfill", {
  fields: {
    folders: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const BackfillRequest = ph.union("BackfillRequest", {
  members: [DateRangeBackfill, FolderListBackfill],
});

export const BackfillItem = ph.object("BackfillItem", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String({ required: true, description: "e.g. 2023 to today" }),
    documentType: ph.String({
      required: true,
      description: "Any backfill document type with an adapter",
    }),
    documentId: ph.PHID({
      description: "Null until the reconciler has created it from the request",
    }),
    request: ph.ref(BackfillRequest, {
      description:
        "How to create it; null when an existing document was attached",
    }),
  },
});

export const BackfillIntent = ph.object("BackfillIntent", {
  fields: {
    enabled: ph.Boolean({
      required: true,
      description: "The Backfill switch: the backfill workflow on or off",
    }),
    batch: ph.ref(BackfillBatch, {
      description:
        "How much per run, and how often; null: the provider's default",
    }),
    items: ph.list(ph.ref(BackfillItem, { required: true }), {
      required: true,
      description: "In the order they run",
    }),
    pinnedId: ph.OID({
      description: "Make active; null: the first unfinished item",
    }),
  },
});

export const IntegrationIntent = ph.object("IntegrationIntent", {
  fields: {
    generation: ph.Int({
      required: true,
      description:
        "Raised by every change to the intent; the reconciler commits a generation",
    }),
    connectionId: ph.PHID({
      description:
        "An existing connection the user picked; null: the reconciler makes one (resources.connectionId)",
    }),
    targetDriveId: ph.PHID({
      description:
        "The drive the imported documents land in; null: the kind's default drive",
    }),
    access: ph.ref(IntegrationAccess, {
      description:
        "What Sektar may do with the account: only read, or read and write. Null: not chosen (read only)",
    }),
    source: ph.ref(IntegrationSource, {
      description: "What to bring in, per kind and provider-neutral",
    }),
    live: ph.ref(LiveIntent, { required: true }),
    backfill: ph.ref(BackfillIntent, { required: true }),
    archived: ph.Boolean({
      required: true,
      description:
        "An archived integration's workflows are archived; its data stays",
    }),
  },
});

export const IntegrationResources = ph.object("IntegrationResources", {
  fields: {
    connectionId: ph.PHID({
      description:
        "The connection the reconciler made, when the intent names none",
    }),
    liveWorkflowId: ph.PHID(),
    backfillWorkflowId: ph.PHID(),
    pluggedItemId: ph.OID({
      description: "The backfill item the backfill workflow points at now",
    }),
  },
});

export const IntegrationApplied = ph.object("IntegrationApplied", {
  fields: {
    generation: ph.Int({ required: true }),
    at: ph.DateTime({ required: true }),
    host: ph.String(),
  },
});

export const IssueSeverity = ph.enum("IssueSeverity", {
  values: ["INFO", "WARNING", "BLOCKING"],
});

export const IntegrationIssue = ph.object("IntegrationIssue", {
  fields: {
    code: ph.String({
      required: true,
      description:
        "Plugin-defined, e.g. NEEDS_SIGN_IN, LIVE_WORKFLOW_MISSING, COVERAGE_GAP",
    }),
    severity: ph.ref(IssueSeverity, { required: true }),
    subject: ph.PHID({
      description: "The workflow, backfill or connection it is about",
    }),
    message: ph.String({ required: true, description: "In the user's words" }),
    fixable: ph.Boolean({
      required: true,
      description: "False: only the user can fix it (Reconnect)",
    }),
    since: ph.DateTime({ required: true }),
  },
});

export const IntegrationCheck = ph.object("IntegrationCheck", {
  fields: {
    at: ph.DateTime({ required: true }),
    host: ph.String(),
    generation: ph.Int({
      required: true,
      description: "The intent generation this pass evaluated",
    }),
    request: ph.OID({ description: "The check request it answered, if any" }),
    issues: ph.list(ph.ref(IntegrationIssue, { required: true }), {
      required: true,
    }),
  },
});

export const IntegrationCheckRequest = ph.object("IntegrationCheckRequest", {
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String(),
  },
});

export const IntegrationFix = ph.object("IntegrationFix", {
  fields: {
    at: ph.DateTime({ required: true }),
    code: ph.String({ required: true }),
    subject: ph.PHID(),
    message: ph.String({ required: true, description: "Put back: ..." }),
  },
});

export const IntegrationRunner = ph.object("IntegrationRunner", {
  fields: {
    reactorId: ph.String({ required: true }),
    label: ph.String({ description: "The machine's name, e.g. Wouter's PC" }),
  },
});

export const IntegrationGrant = ph.object("IntegrationGrant", {
  fields: {
    statement: ph.String({
      required: true,
      description:
        "The signed statement naming this environment's runner key (ADR 0008)",
    }),
    person: ph.String({
      required: true,
      description: "The person it acts for",
    }),
    grantedAt: ph.DateTime({ required: true }),
    expiresAt: ph.DateTime({
      required: true,
      description: "When the statement ends; a signed-in browser renews it",
    }),
  },
});

export const IntegrationState = ph.object("IntegrationState", {
  fields: {
    kind: ph.ref(IntegrationKind, {
      description: "What comes in; fixed by INITIALIZE. Null until then",
    }),
    provider: ph.String({
      description:
        "How it comes in: a provider adapter id (google-calendar, gmail, imap). Null until INITIALIZE",
    }),
    providerOptions: ph.Unknown({
      description: "Settings only this provider has, checked by its adapter",
    }),
    intent: ph.ref(IntegrationIntent, {
      required: true,
      description: "What the user asked for; written from the app",
    }),
    resources: ph.ref(IntegrationResources, {
      required: true,
      description: "What the reconciler built for the intent",
    }),
    applied: ph.ref(IntegrationApplied, {
      description: "The last intent generation the reconciler committed",
    }),
    check: ph.ref(IntegrationCheck, {
      description: "The reconciler's last pass: what it found",
    }),
    checkRequest: ph.ref(IntegrationCheckRequest, {
      description: "A check asked for from the app (Check now)",
    }),
    fixes: ph.list(ph.ref(IntegrationFix, { required: true }), {
      required: true,
      description: "What the reconciler put back, latest first, at most 20",
    }),
    runner: ph.ref(IntegrationRunner, {
      description:
        "The reactor that fetches and holds the token; null: the switchboard that owns this drive, until it claims it",
    }),
    grant: ph.ref(IntegrationGrant, {
      description:
        "Who lets Sektar write for this integration; null: nobody yet",
    }),
  },
});

export const integrationModel = defineDocumentModel({
  id: "sektar/integration",
  name: "Integration",
  description:
    "An account Sektar keeps in sync (mail, bank, calendar, hours): what the user asked for, what the reconciler on the runner built for it, the generation it committed, and what it found on its last check.",
  extension: "intg",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.app" },

  scopes: {
    global: {
      schema: IntegrationState,
      initialValue: {
        kind: null,
        provider: null,
        providerOptions: null,
        intent: {
          generation: 0,
          connectionId: null,
          targetDriveId: null,
          access: null,
          source: null,
          live: {
            enabled: true,
            every: {
              value: 5,
              unit: "MINUTES",
            },
          },
          backfill: {
            enabled: true,
            batch: null,
            items: [],
            pinnedId: null,
          },
          archived: false,
        },
        resources: {
          connectionId: null,
          liveWorkflowId: null,
          backfillWorkflowId: null,
          pluggedItemId: null,
        },
        applied: null,
        check: null,
        checkRequest: null,
        fixes: [],
        runner: null,
        grant: null,
      },
    },
  },
});
