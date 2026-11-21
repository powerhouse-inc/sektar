/**
 * The Integration reconciler operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { integrationModel, IssueSeverity } from "../definition.js";

export const RequestCheckInput = ph.input("RequestCheckInput", {
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String(),
  },
});

export const RecordRunnerInput = ph.input("RecordRunnerInput", {
  fields: { reactorId: ph.String({ required: true }), label: ph.String() },
});

export const RecordResourcesInput = ph.input("RecordResourcesInput", {
  fields: {
    connectionId: ph.PHID(),
    liveWorkflowId: ph.PHID(),
    backfillWorkflowId: ph.PHID(),
    pluggedItemId: ph.OID(),
  },
});

export const RecordBackfillDocumentInput = ph.input(
  "RecordBackfillDocumentInput",
  {
    fields: {
      itemId: ph.OID({ required: true, description: "The backfill item" }),
      documentId: ph.PHID({
        required: true,
        description: "The backfill document the reconciler created for it",
      }),
    },
  },
);

export const IntegrationIssueInput = ph.input("IntegrationIssueInput", {
  fields: {
    code: ph.String({ required: true }),
    severity: ph.ref(IssueSeverity, { required: true }),
    subject: ph.PHID(),
    message: ph.String({ required: true }),
    fixable: ph.Boolean({ required: true }),
    since: ph.DateTime({ required: true }),
  },
});

export const IntegrationFixInput = ph.input("IntegrationFixInput", {
  fields: {
    at: ph.DateTime({ required: true }),
    code: ph.String({ required: true }),
    subject: ph.PHID(),
    message: ph.String({ required: true }),
  },
});

export const RecordCheckInput = ph.input("RecordCheckInput", {
  fields: {
    at: ph.DateTime({ required: true }),
    host: ph.String(),
    generation: ph.Int({
      required: true,
      description: "The intent generation this pass evaluated",
    }),
    request: ph.OID({ description: "The check request it answered, if any" }),
    issues: ph.list(ph.ref(IntegrationIssueInput, { required: true }), {
      required: true,
    }),
    fixes: ph.list(ph.ref(IntegrationFixInput, { required: true }), {
      required: true,
    }),
    committed: ph.Boolean({
      required: true,
      description:
        "Everything the reconciler can do for this generation is done",
    }),
  },
});

export const integrationReconciler = integrationModel.module("reconciler", {
  description:
    "What the reconciler on the runner writes back: who runs it, what it built, what it found; and the app asking it to look again",
  operations: (scopes) => ({
    requestCheck: scopes.global({
      input: RequestCheckInput,
      reduce(state, _input, { action }) {
        state.checkRequest = {
          id: action.input.id,
          requestedAt: action.input.requestedAt,
          requestedBy: action.input.requestedBy ?? null,
        };
      },
    }),
    recordRunner: scopes.global({
      input: RecordRunnerInput,
      errors: {
        RunnerTakenError: {
          code: "RUNNER_TAKEN",
          description: "Another switchboard runs this integration",
        },
      },
      reduce(state, _input, { action, errors: { RunnerTakenError } }) {
        if (state.runner && state.runner.reactorId !== action.input.reactorId)
          throw new RunnerTakenError(
            `${state.runner.reactorId} runs this integration`,
          );
        state.runner = {
          reactorId: action.input.reactorId,
          label: action.input.label ?? null,
        };
      },
    }),
    recordResources: scopes.global({
      input: RecordResourcesInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        const r = state.resources;
        if (i.connectionId) r.connectionId = i.connectionId;
        if (i.liveWorkflowId) r.liveWorkflowId = i.liveWorkflowId;
        if (i.backfillWorkflowId) r.backfillWorkflowId = i.backfillWorkflowId;
        if (i.pluggedItemId) r.pluggedItemId = i.pluggedItemId;
      },
    }),
    recordBackfillDocument: scopes.global({
      input: RecordBackfillDocumentInput,
      errors: {
        BackfillNotFoundError: {
          code: "BACKFILL_NOT_FOUND",
          description: "The integration has no backfill item with this id",
        },
      },
      reduce(state, _input, { action, errors: { BackfillNotFoundError } }) {
        const item = state.intent.backfill.items.find(
          (b) => b.id === action.input.itemId,
        );
        if (!item)
          throw new BackfillNotFoundError(`No backfill ${action.input.itemId}`);
        item.documentId = action.input.documentId;
      },
    }),
    recordCheck: scopes.global({
      input: RecordCheckInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        state.check = {
          at: i.at,
          host: i.host ?? null,
          generation: i.generation,
          request: i.request ?? null,
          issues: i.issues.map((x) => ({
            code: x.code,
            severity: x.severity,
            subject: x.subject ?? null,
            message: x.message,
            fixable: x.fixable,
            since: x.since,
          })),
        };
        if (i.request && state.checkRequest?.id === i.request)
          state.checkRequest = null;
        state.fixes = [
          ...i.fixes.map((f) => ({
            at: f.at,
            code: f.code,
            subject: f.subject ?? null,
            message: f.message,
          })),
          ...state.fixes,
        ].slice(0, 20);
        // A commit for an older generation is ignored: the user changed something meanwhile.
        if (i.committed && i.generation === state.intent.generation) {
          state.applied = {
            generation: i.generation,
            at: i.at,
            host: i.host ?? null,
          };
        }
      },
    }),
  }),
});
