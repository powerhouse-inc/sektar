/**
 * The Bank Account document model. Each version is a named export, and
 * `BankAccount` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { bankAccountUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { bankAccountV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [bankAccountV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const BankAccountV1 = family.at(1);

export const BankAccount = BankAccountV1;

export const bankAccountUpgradeManifest = family.upgradeManifest;
