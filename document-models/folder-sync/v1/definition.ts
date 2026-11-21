/**
 * Version 1 of the Folder Sync document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const FolderSyncDirection = ph.enum("FolderSyncDirection", {
  values: ["TO_DISK"],
});

export const FolderSyncTrigger = ph.enum("FolderSyncTrigger", {
  values: ["MANUAL", "ON_CHANGE"],
});

export const FolderSyncContent = ph.enum("FolderSyncContent", {
  values: ["SOURCE", "SOURCE_AND_RENDITIONS"],
});

export const FolderSyncOtherDocuments = ph.enum("FolderSyncOtherDocuments", {
  values: ["SKIP", "EXPORT_PHD"],
});

export const FolderSyncRemovedPolicy = ph.enum("FolderSyncRemovedPolicy", {
  values: ["KEEP", "DELETE"],
});

export const FolderSyncConflictPolicy = ph.enum("FolderSyncConflictPolicy", {
  values: ["SKIP", "OVERWRITE", "KEEP_BOTH"],
});

export const FolderSyncFromDisk = ph.enum("FolderSyncFromDisk", {
  values: [
    {
      name: "OFF",
      description:
        "Changes on disk are left alone (and a changed file is a conflict)",
    },
    {
      name: "PLACEHOLDERS",
      description: "Changes on disk become placeholders, pulled by hand",
    },
    {
      name: "AUTO_PULL",
      description:
        "New and changed files are pulled; deletions stay placeholders",
    },
    {
      name: "AUTO_PULL_WITH_DELETES",
      description: "New and changed files are pulled, and deletions too",
    },
  ],
});

export const FolderSyncOptions = ph.object("FolderSyncOptions", {
  fields: {
    trigger: ph.ref(FolderSyncTrigger, {
      required: true,
      description: "Run when asked only, or also whenever the folder changes",
    }),
    writeFiles: ph.Boolean({
      description:
        "Write the drive's Files to disk; off leaves the disk to be read from only. Absent means on.",
    }),
    includeSubfolders: ph.Boolean({ required: true }),
    content: ph.ref(FolderSyncContent, {
      required: true,
      description:
        "What is written for a File: its source, or its source and its renditions",
    }),
    otherDocuments: ph.ref(FolderSyncOtherDocuments, {
      required: true,
      description:
        "What happens to documents that are not Files (invoices, trips)",
    }),
    onRemoved: ph.ref(FolderSyncRemovedPolicy, {
      required: true,
      description:
        "What happens to a file on disk whose document left the folder",
    }),
    onConflict: ph.ref(FolderSyncConflictPolicy, {
      required: true,
      description:
        "What happens to a file on disk that was changed since it was written",
    }),
    fromDisk: ph.ref(FolderSyncFromDisk, {
      description:
        "What a change found on disk becomes: nothing, a placeholder to pull, or a pull",
    }),
  },
});

export const FolderSyncStatus = ph.enum("FolderSyncStatus", {
  values: ["NEVER", "REQUESTED", "RUNNING", "OK", "PARTIAL", "ERROR"],
});

export const FolderSyncRequest = ph.object("FolderSyncRequest", {
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String({
      description: "Who asked: app, workflow, or a name",
    }),
    full: ph.Boolean({
      required: true,
      description: "Rewrite every file, not only the changed ones",
    }),
  },
});

export const FolderSyncHost = ph.object("FolderSyncHost", {
  fields: { name: ph.String(), platform: ph.String(), reactorId: ph.String() },
});

export const FolderSyncRunStatus = ph.enum("FolderSyncRunStatus", {
  values: ["RUNNING", "OK", "PARTIAL", "ERROR", "CANCELLED"],
});

export const FolderSyncRun = ph.object("FolderSyncRun", {
  fields: {
    id: ph.OID({ required: true }),
    requestId: ph.OID({ description: "The request the run answered" }),
    startedAt: ph.DateTime({ required: true }),
    finishedAt: ph.DateTime(),
    status: ph.ref(FolderSyncRunStatus, { required: true }),
    full: ph.Boolean({ required: true }),
    driveRevision: ph.Int({
      description: "The drive's revision the run copied",
    }),
    written: ph.Int({ required: true }),
    unchanged: ph.Int({ required: true }),
    deleted: ph.Int({ required: true }),
    skipped: ph.Int({ required: true }),
    conflicts: ph.Int({ required: true }),
    errors: ph.Int({ required: true }),
    bytesWritten: ph.Float({ required: true }),
    placeholders: ph.Int({
      description: "Changes found on disk recorded as placeholders",
    }),
    pulled: ph.Int({
      description: "Changes found on disk pulled into the drive",
    }),
    error: ph.String(),
  },
});

export const FolderSyncIssueKind = ph.enum("FolderSyncIssueKind", {
  values: ["CONFLICT", "ERROR", "NAME_CLASH", "PATH_TOO_LONG", "NO_SOURCE"],
});

export const FolderSyncIssue = ph.object("FolderSyncIssue", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(FolderSyncIssueKind, { required: true }),
    nodeId: ph.OID(),
    documentId: ph.PHID(),
    relativePath: ph.String({
      description: "Where the file is, or would be, below the local folder",
    }),
    message: ph.String({ required: true }),
    at: ph.DateTime({ required: true }),
  },
});

export const FolderSyncPull = ph.object("FolderSyncPull", {
  description: "A request to pull placeholders into the drive",
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String(),
    nodeIds: ph.list(ph.OID({ required: true }), {
      required: true,
      description:
        "The placeholders' drive nodes; empty pulls every placeholder of the mapping",
    }),
  },
});

export const FolderSyncState = ph.object("FolderSyncState", {
  fields: {
    driveId: ph.PHID({ description: "The drive the mapped folder is in" }),
    folderId: ph.OID({
      description: "The mapped drive folder; null maps the drive's root",
    }),
    folderPath: ph.String({
      description:
        "The folder's path in the drive when it was mapped, for display, e.g. kwartaalaangiftes/2026-Q3",
    }),
    localPath: ph.String({
      description:
        "The folder on the Switchboard's machine the files are written to (an absolute path)",
    }),
    direction: ph.ref(FolderSyncDirection, { required: true }),
    enabled: ph.Boolean({
      required: true,
      description: "A disabled mapping is kept but never run",
    }),
    options: ph.ref(FolderSyncOptions, { required: true }),
    status: ph.ref(FolderSyncStatus, { required: true }),
    request: ph.ref(FolderSyncRequest, {
      description:
        "The latest request for a run: when, by whom (the app, a workflow), and whether everything is rewritten",
    }),
    host: ph.ref(FolderSyncHost, {
      description: "The Switchboard that ran this mapping last",
    }),
    runs: ph.list(ph.ref(FolderSyncRun, { required: true }), {
      required: true,
      description: "The runs, latest first, at most 20",
    }),
    issues: ph.list(ph.ref(FolderSyncIssue, { required: true }), {
      required: true,
      description:
        "What the last run could not write, or found changed on disk",
    }),
    pulls: ph.list(ph.ref(FolderSyncPull, { required: true }), {
      description: "Pulls asked for and not done yet",
    }),
  },
});

export const folderSyncModel = defineDocumentModel({
  id: "sektar/folder-sync",
  name: "Folder Sync",
  description:
    "A drive folder mapped onto a folder on the Switchboard's machine, and the state of keeping it written there: the options, the requests for a run, the runs, and the files that could not be written.",
  extension: "sync",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.app" },

  scopes: {
    global: {
      schema: FolderSyncState,
      initialValue: {
        driveId: null,
        folderId: null,
        folderPath: null,
        localPath: null,
        direction: "TO_DISK",
        enabled: true,
        options: {
          trigger: "MANUAL",
          includeSubfolders: true,
          content: "SOURCE",
          otherDocuments: "SKIP",
          onRemoved: "KEEP",
          onConflict: "SKIP",
          fromDisk: "OFF",
          writeFiles: true,
        },
        status: "NEVER",
        request: null,
        host: null,
        runs: [],
        issues: [],
        pulls: [],
      },
    },
  },
});
