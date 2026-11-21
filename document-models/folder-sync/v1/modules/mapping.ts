/**
 * The Folder Sync mapping operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  FolderSyncConflictPolicy,
  FolderSyncContent,
  FolderSyncFromDisk,
  folderSyncModel,
  FolderSyncOtherDocuments,
  FolderSyncRemovedPolicy,
  FolderSyncTrigger,
} from "../definition.js";
import { InvalidLocalPathError } from "../errors.js";

import { normalize } from "../utils.js";

export const SetTargetInput = ph.input("SetTargetInput", {
  fields: {
    driveId: ph.PHID({ required: true }),
    folderId: ph.OID({ description: "Null maps the drive's root" }),
    folderPath: ph.String(),
  },
});

export const SetLocalPathInput = ph.input("SetLocalPathInput", {
  fields: { localPath: ph.String({ required: true }) },
});

export const SetOptionsInput = ph.input("SetOptionsInput", {
  fields: {
    trigger: ph.ref(FolderSyncTrigger),
    writeFiles: ph.Boolean(),
    includeSubfolders: ph.Boolean(),
    content: ph.ref(FolderSyncContent),
    otherDocuments: ph.ref(FolderSyncOtherDocuments),
    onRemoved: ph.ref(FolderSyncRemovedPolicy),
    onConflict: ph.ref(FolderSyncConflictPolicy),
    fromDisk: ph.ref(FolderSyncFromDisk),
  },
});

export const SetEnabledInput = ph.input("SetEnabledInput", {
  fields: { enabled: ph.Boolean({ required: true }) },
});

export const folderSyncMapping = folderSyncModel.module("mapping", {
  description: "Which drive folder goes where on disk, and how",
  operations: (scopes) => ({
    setTarget: scopes.global({
      input: SetTargetInput,
      reduce(state, _input, { action }) {
        normalize(state);
        const i = action.input;
        state.driveId = i.driveId;
        state.folderId = i.folderId ?? null;
        state.folderPath = i.folderPath ?? null;
      },
    }),
    setLocalPath: scopes.global({
      input: SetLocalPathInput,
      errors: {
        InvalidLocalPathError: {
          code: "INVALID_LOCAL_PATH",
          description:
            "The local path must be an absolute path on the Switchboard's machine",
        },
      },
      reduce(state, _input, { action }) {
        normalize(state);
        const path = action.input.localPath.trim();
        if (!/^([A-Za-z]:[\\/]|\\\\|\/)/.test(path))
          throw new InvalidLocalPathError(`"${path}" is not an absolute path`);
        state.localPath = path;
      },
    }),
    setOptions: scopes.global({
      input: SetOptionsInput,
      reduce(state, _input, { action }) {
        normalize(state);
        const i = action.input;
        const o = state.options;
        if (i.trigger) o.trigger = i.trigger;
        if (i.writeFiles !== undefined && i.writeFiles !== null)
          o.writeFiles = i.writeFiles;
        if (i.includeSubfolders !== undefined && i.includeSubfolders !== null)
          o.includeSubfolders = i.includeSubfolders;
        if (i.content) o.content = i.content;
        if (i.otherDocuments) o.otherDocuments = i.otherDocuments;
        if (i.onRemoved) o.onRemoved = i.onRemoved;
        if (i.onConflict) o.onConflict = i.onConflict;
        if (i.fromDisk) o.fromDisk = i.fromDisk;
      },
    }),
    setEnabled: scopes.global({
      input: SetEnabledInput,
      reduce(state, _input, { action }) {
        normalize(state);
        state.enabled = action.input.enabled;
      },
    }),
  }),
});
