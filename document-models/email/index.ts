/**
 * The Email document model. Each version is a named export, and
 * `Email` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { emailUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { emailV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [emailV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const EmailV1 = family.at(1);

export const Email = EmailV1;

export const emailUpgradeManifest = family.upgradeManifest;
