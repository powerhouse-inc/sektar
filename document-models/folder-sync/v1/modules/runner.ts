/**
 * The Folder Sync runner operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  FolderSyncIssueKind,
  folderSyncModel,
  FolderSyncRunStatus,
} from "../definition.js";
import {
  DuplicateIssueIdError,
  DuplicateRunIdError,
  InvalidRunStatusError,
  IssueNotFoundError,
  PullNotFoundError,
  RunFinishedError,
  RunNotFoundError,
} from "../errors.js";

import { normalize } from "../utils.js";

export const StartRunInput = ph.input("StartRunInput", {
  fields: {
    id: ph.OID({ required: true }),
    requestId: ph.OID(),
    startedAt: ph.DateTime({ required: true }),
    full: ph.Boolean(),
    driveRevision: ph.Int(),
    hostName: ph.String(),
    hostPlatform: ph.String(),
    reactorId: ph.String(),
  },
});

export const FinishRunInput = ph.input("FinishRunInput", {
  fields: {
    id: ph.OID({ required: true }),
    finishedAt: ph.DateTime({ required: true }),
    status: ph.ref(FolderSyncRunStatus, { required: true }),
    written: ph.Int(),
    unchanged: ph.Int(),
    deleted: ph.Int(),
    skipped: ph.Int(),
    conflicts: ph.Int(),
    errors: ph.Int(),
    bytesWritten: ph.Float(),
    placeholders: ph.Int(),
    pulled: ph.Int(),
    error: ph.String(),
  },
});

export const FolderSyncIssueInput = ph.input("FolderSyncIssueInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(FolderSyncIssueKind, { required: true }),
    nodeId: ph.OID(),
    documentId: ph.PHID(),
    relativePath: ph.String(),
    message: ph.String({ required: true }),
    at: ph.DateTime({ required: true }),
  },
});

export const SetIssuesInput = ph.input("SetIssuesInput", {
  fields: {
    issues: ph.list(ph.ref(FolderSyncIssueInput, { required: true }), {
      required: true,
    }),
  },
});

export const ResolveIssueInput = ph.input("ResolveIssueInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const CompletePullInput = ph.input("CompletePullInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const folderSyncRunner = folderSyncModel.module("runner", {
  description:
    "What the Switchboard reports: the runs and the files it could not write",
  operations: (scopes) => ({
    startRun: scopes.global({
      input: StartRunInput,
      errors: {
        DuplicateRunIdError: {
          code: "DUPLICATE_RUN_ID",
          description: "A run with this id is already recorded",
        },
      },
      reduce(state, _input, { action }) {
        normalize(state);
        const i = action.input;
        if (state.runs.some((r) => r.id === i.id))
          throw new DuplicateRunIdError(`Run ${i.id} exists`);
        state.runs.unshift({
          id: i.id,
          requestId: i.requestId ?? null,
          startedAt: i.startedAt,
          finishedAt: null,
          status: "RUNNING",
          full: i.full ?? false,
          driveRevision: i.driveRevision ?? null,
          written: 0,
          unchanged: 0,
          deleted: 0,
          skipped: 0,
          conflicts: 0,
          errors: 0,
          bytesWritten: 0,
          placeholders: 0,
          pulled: 0,
          error: null,
        });
        state.runs.splice(20);
        state.host = {
          name: i.hostName ?? null,
          platform: i.hostPlatform ?? null,
          reactorId: i.reactorId ?? null,
        };
        state.status = "RUNNING";
      },
    }),
    finishRun: scopes.global({
      input: FinishRunInput,
      errors: {
        RunNotFoundError: {
          code: "RUN_NOT_FOUND",
          description: "No run with this id",
        },
        RunFinishedError: {
          code: "RUN_FINISHED",
          description: "The run has finished already",
        },
        InvalidRunStatusError: {
          code: "INVALID_RUN_STATUS",
          description: "A run finishes as OK, PARTIAL, ERROR or CANCELLED",
        },
      },
      reduce(state, _input, { action }) {
        const { pulls } = normalize(state);
        const i = action.input;
        const run = state.runs.find((r) => r.id === i.id);
        if (!run) throw new RunNotFoundError(`No run ${i.id}`);
        if (run.finishedAt)
          throw new RunFinishedError(
            `Run ${i.id} finished at ${run.finishedAt}`,
          );
        if (i.status === "RUNNING")
          throw new InvalidRunStatusError("A finished run cannot be RUNNING");
        run.finishedAt = i.finishedAt;
        run.status = i.status;
        run.written = i.written ?? 0;
        run.unchanged = i.unchanged ?? 0;
        run.deleted = i.deleted ?? 0;
        run.skipped = i.skipped ?? 0;
        run.conflicts = i.conflicts ?? 0;
        run.errors = i.errors ?? 0;
        run.bytesWritten = i.bytesWritten ?? 0;
        run.placeholders = i.placeholders ?? 0;
        run.pulled = i.pulled ?? 0;
        run.error = i.error ?? null;
        // A request that arrived while the run was going is still owed a run.
        const owed =
          (Boolean(state.request) && state.request?.id !== run.requestId) ||
          pulls.length > 0;
        state.status = owed
          ? "REQUESTED"
          : i.status === "OK"
            ? "OK"
            : i.status === "PARTIAL"
              ? "PARTIAL"
              : "ERROR";
      },
    }),
    setIssues: scopes.global({
      input: SetIssuesInput,
      errors: {
        DuplicateIssueIdError: {
          code: "DUPLICATE_ISSUE_ID",
          description: "Two issues share an id",
        },
      },
      reduce(state, _input, { action }) {
        normalize(state);
        const issues = action.input.issues;
        const ids = new Set(issues.map((x) => x.id));
        if (ids.size !== issues.length)
          throw new DuplicateIssueIdError("Two issues share an id");
        state.issues = issues.map((x) => ({
          id: x.id,
          kind: x.kind,
          nodeId: x.nodeId ?? null,
          documentId: x.documentId ?? null,
          relativePath: x.relativePath ?? null,
          message: x.message,
          at: x.at,
        }));
      },
    }),
    resolveIssue: scopes.global({
      input: ResolveIssueInput,
      errors: {
        IssueNotFoundError: {
          code: "ISSUE_NOT_FOUND",
          description: "No issue with this id",
        },
      },
      reduce(state, _input, { action }) {
        normalize(state);
        const at = state.issues.findIndex((x) => x.id === action.input.id);
        if (at < 0) throw new IssueNotFoundError(`No issue ${action.input.id}`);
        state.issues.splice(at, 1);
      },
    }),
    completePull: scopes.global({
      input: CompletePullInput,
      errors: {
        PullNotFoundError: {
          code: "PULL_NOT_FOUND",
          description: "No pull with this id",
        },
      },
      reduce(state, _input, { action }) {
        const { pulls } = normalize(state);
        const at = pulls.findIndex((p) => p.id === action.input.id);
        if (at < 0) throw new PullNotFoundError(`No pull ${action.input.id}`);
        pulls.splice(at, 1);
      },
    }),
  }),
});
