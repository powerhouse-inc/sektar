/**
 * The Integration document model. Each version is a named export, and
 * `Integration` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { integrationUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { integrationV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [integrationV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const IntegrationV1 = family.at(1);

export const Integration = IntegrationV1;

export const integrationUpgradeManifest = family.upgradeManifest;
