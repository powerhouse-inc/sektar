/**
 * The Folder Sync sync operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { folderSyncModel } from "../definition.js";
import {
  DuplicatePullIdError,
  FromDiskOffError,
  MappingDisabledError,
  NotConfiguredError,
} from "../errors.js";

import { normalize } from "../utils.js";

export const RequestSyncInput = ph.input("RequestSyncInput", {
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String(),
    full: ph.Boolean(),
  },
});

export const RequestPullInput = ph.input("RequestPullInput", {
  fields: {
    id: ph.OID({ required: true }),
    requestedAt: ph.DateTime({ required: true }),
    requestedBy: ph.String(),
    nodeIds: ph.list(ph.OID({ required: true }), {
      description:
        "The placeholders' drive nodes; empty or absent pulls every placeholder",
    }),
  },
});

export const folderSyncSync = folderSyncModel.module("sync", {
  description: "Asking for a run: from the app, or from a workflow",
  operations: (scopes) => ({
    requestSync: scopes.global({
      input: RequestSyncInput,
      errors: {
        NotConfiguredError: {
          code: "NOT_CONFIGURED",
          description: "The mapping has no drive folder or no local path yet",
        },
        MappingDisabledError: {
          code: "MAPPING_DISABLED",
          description: "The mapping is disabled",
        },
      },
      reduce(state, _input, { action }) {
        normalize(state);
        const i = action.input;
        if (!state.driveId || !state.localPath)
          throw new NotConfiguredError(
            "Set the drive folder and the local path first",
          );
        if (!state.enabled)
          throw new MappingDisabledError("Enable the mapping first");
        state.request = {
          id: i.id,
          requestedAt: i.requestedAt,
          requestedBy: i.requestedBy ?? null,
          full: i.full ?? false,
        };
        if (state.status !== "RUNNING") state.status = "REQUESTED";
      },
    }),
    requestPull: scopes.global({
      input: RequestPullInput,
      errors: {
        NotConfiguredError: {
          code: "NOT_CONFIGURED",
          description: "The mapping has no drive folder or no local path yet",
        },
        MappingDisabledError: {
          code: "MAPPING_DISABLED",
          description: "The mapping is disabled",
        },
        FromDiskOffError: {
          code: "FROM_DISK_OFF",
          description: "Changes from disk are turned off for this mapping",
        },
        DuplicatePullIdError: {
          code: "DUPLICATE_PULL_ID",
          description: "A pull with this id is already asked for",
        },
      },
      reduce(state, _input, { action }) {
        const { fromDisk, pulls } = normalize(state);
        const i = action.input;
        if (!state.driveId || !state.localPath)
          throw new NotConfiguredError(
            "Set the drive folder and the local path first",
          );
        if (!state.enabled)
          throw new MappingDisabledError("Enable the mapping first");
        if (fromDisk === "OFF")
          throw new FromDiskOffError("Turn on changes from disk first");
        if (pulls.some((p) => p.id === i.id))
          throw new DuplicatePullIdError(`Pull ${i.id} exists`);
        pulls.push({
          id: i.id,
          requestedAt: i.requestedAt,
          requestedBy: i.requestedBy ?? null,
          nodeIds: [...new Set(i.nodeIds ?? [])],
        });
        if (state.status !== "RUNNING") state.status = "REQUESTED";
      },
    }),
  }),
});
