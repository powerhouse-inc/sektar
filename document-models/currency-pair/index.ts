/**
 * The Currency Pair document model. Each version is a named export, and
 * `CurrencyPair` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { currencyPairUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { currencyPairV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [currencyPairV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const CurrencyPairV1 = family.at(1);

export const CurrencyPair = CurrencyPairV1;

export const currencyPairUpgradeManifest = family.upgradeManifest;
