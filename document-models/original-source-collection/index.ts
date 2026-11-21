/**
 * The OriginalSourceCollection document model. Each version is a named export, and
 * `OriginalSourceCollection` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { originalSourceCollectionUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { originalSourceCollectionV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [originalSourceCollectionV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const OriginalSourceCollectionV1 = family.at(1);

export const OriginalSourceCollection = OriginalSourceCollectionV1;

export const originalSourceCollectionUpgradeManifest = family.upgradeManifest;
