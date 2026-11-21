/**
 * The Books Settings document model. Each version is a named export, and
 * `BooksSettings` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { booksSettingsUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { booksSettingsV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [booksSettingsV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const BooksSettingsV1 = family.at(1);

export const BooksSettings = BooksSettingsV1;

export const booksSettingsUpgradeManifest = family.upgradeManifest;
