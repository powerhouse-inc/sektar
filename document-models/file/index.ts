/**
 * The File document model. Each version is a named export, and
 * `File` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { fileUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { fileV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [fileV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const FileV1 = family.at(1);

export const File = FileV1;

export const fileUpgradeManifest = family.upgradeManifest;
