/**
 * The Contact document model. Each version is a named export, and
 * `Contact` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { contactUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { contactV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [contactV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const ContactV1 = family.at(1);

export const Contact = ContactV1;

export const contactUpgradeManifest = family.upgradeManifest;
