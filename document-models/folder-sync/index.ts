/**
 * The Folder Sync document model. Each version is a named export, and
 * `FolderSync` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { folderSyncUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { folderSyncV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [folderSyncV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const FolderSyncV1 = family.at(1);

export const FolderSync = FolderSyncV1;

export const folderSyncUpgradeManifest = family.upgradeManifest;
