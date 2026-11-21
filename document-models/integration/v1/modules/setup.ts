/**
 * The Integration setup operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  IntegrationAccess,
  IntegrationKind,
  integrationModel,
} from "../definition.js";

export const InitializeInput = ph.input("InitializeInput", {
  fields: {
    kind: ph.ref(IntegrationKind, { required: true }),
    provider: ph.String({ required: true }),
  },
});

export const SetAccessInput = ph.input("SetAccessInput", {
  fields: { access: ph.ref(IntegrationAccess, { required: true }) },
});

export const SetConnectionInput = ph.input("SetConnectionInput", {
  fields: {
    connectionId: ph.PHID({
      description:
        "An existing connection to use (an API key shared with others); omit to let the reconciler make one",
    }),
  },
});

export const CalendarRefInput = ph.input("CalendarRefInput", {
  fields: { id: ph.String({ required: true }), name: ph.String() },
});

export const SetCalendarSourceInput = ph.input("SetCalendarSourceInput", {
  fields: {
    calendars: ph.list(ph.ref(CalendarRefInput, { required: true }), {
      required: true,
    }),
    allOwned: ph.Boolean({ required: true }),
  },
});

export const SetEmailSourceInput = ph.input("SetEmailSourceInput", {
  fields: {
    mailbox: ph.String({ required: true }),
    address: ph.String(),
    folders: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const BankAccountLinkInput = ph.input("BankAccountLinkInput", {
  fields: {
    accountId: ph.String({ required: true }),
    accountKey: ph.String({ required: true }),
    bankAccountId: ph.PHID({ required: true }),
    label: ph.String(),
  },
});

export const SetTransactionsSourceInput = ph.input(
  "SetTransactionsSourceInput",
  {
    fields: {
      bankConnectionId: ph.String({ required: true }),
      accounts: ph.list(ph.ref(BankAccountLinkInput, { required: true }), {
        required: true,
      }),
    },
  },
);

export const SetGrantInput = ph.input("SetGrantInput", {
  fields: {
    statement: ph.String({
      required: true,
      description: "The signed statement naming this environment's runner key",
    }),
    person: ph.String({
      required: true,
      description: "The person it acts for",
    }),
    grantedAt: ph.DateTime({ required: true }),
    expiresAt: ph.DateTime({
      required: true,
      description: "When the statement ends",
    }),
  },
});

export const ClearGrantInput = ph.input("ClearGrantInput", {
  fields: { _: ph.Boolean() },
});

export const integrationSetup = integrationModel.module("setup", {
  description: "What the integration is: its kind, provider, access and source",
  operations: (scopes) => ({
    initialize: scopes.global({
      input: InitializeInput,
      errors: {
        AlreadyInitializedError: {
          code: "ALREADY_INITIALIZED",
          description: "The integration's kind and provider are set once",
        },
      },
      reduce(state, _input, { action, errors: { AlreadyInitializedError } }) {
        if (state.kind)
          throw new AlreadyInitializedError(
            "The integration is set up already",
          );
        state.kind = action.input.kind;
        state.provider = action.input.provider;
      },
    }),
    setAccess: scopes.global({
      input: SetAccessInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
      },
      reduce(state, _input, { action, errors: { NotInitializedError } }) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        state.intent.access = action.input.access;
        state.intent.generation += 1;
      },
    }),
    setConnection: scopes.global({
      input: SetConnectionInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
      },
      reduce(state, _input, { action, errors: { NotInitializedError } }) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        state.intent.connectionId = action.input.connectionId ?? null;
        state.intent.generation += 1;
      },
    }),
    setCalendarSource: scopes.global({
      input: SetCalendarSourceInput,
      errors: {
        WrongKindError: {
          code: "WRONG_KIND",
          description: "This source belongs to another kind of integration",
        },
      },
      reduce(state, _input, { action, errors: { WrongKindError } }) {
        if (state.kind !== "CALENDAR")
          throw new WrongKindError("Only a calendar integration has calendars");
        state.intent.source = {
          calendars: action.input.allOwned
            ? []
            : action.input.calendars.map((c) => ({
                id: c.id,
                name: c.name ?? null,
              })),
          allOwned: action.input.allOwned,
        };
        state.intent.generation += 1;
      },
    }),
    setEmailSource: scopes.global({
      input: SetEmailSourceInput,
      errors: {
        WrongKindError: {
          code: "WRONG_KIND",
          description: "This source belongs to another kind of integration",
        },
      },
      reduce(state, _input, { action, errors: { WrongKindError } }) {
        if (state.kind !== "EMAIL")
          throw new WrongKindError("Only an email integration has a mailbox");
        state.intent.source = {
          mailbox: action.input.mailbox,
          address: action.input.address ?? null,
          folders: action.input.folders,
        };
        state.intent.generation += 1;
      },
    }),
    setTransactionsSource: scopes.global({
      input: SetTransactionsSourceInput,
      errors: {
        WrongKindError: {
          code: "WRONG_KIND",
          description: "This source belongs to another kind of integration",
        },
      },
      reduce(state, _input, { action, errors: { WrongKindError } }) {
        if (state.kind !== "TRANSACTIONS")
          throw new WrongKindError(
            "Only a transactions integration has bank accounts",
          );
        state.intent.source = {
          bankConnectionId: action.input.bankConnectionId,
          accounts: action.input.accounts.map((a) => ({
            accountId: a.accountId,
            accountKey: a.accountKey,
            bankAccountId: a.bankAccountId,
            label: a.label ?? null,
          })),
        };
        state.intent.generation += 1;
      },
    }),
    setGrant: scopes.global({
      description: "The person lets Sektar write for this integration",
      input: SetGrantInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
      },
      reduce(state, _input, { action, errors: { NotInitializedError } }) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        state.grant = {
          statement: action.input.statement,
          person: action.input.person,
          grantedAt: action.input.grantedAt,
          expiresAt: action.input.expiresAt,
        };
      },
    }),
    clearGrant: scopes.global({
      description:
        "Takes the permission back: the reconciler stops signing for this integration",
      input: ClearGrantInput,
      reduce(state, _input, { action }) {
        state.grant = null;
      },
    }),
  }),
});
