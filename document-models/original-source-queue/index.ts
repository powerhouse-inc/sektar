/**
 * The OriginalSourceQueue document model. Each version is a named export, and
 * `OriginalSourceQueue` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { originalSourceQueueUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { originalSourceQueueV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [originalSourceQueueV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const OriginalSourceQueueV1 = family.at(1);

export const OriginalSourceQueue = OriginalSourceQueueV1;

export const originalSourceQueueUpgradeManifest = family.upgradeManifest;
