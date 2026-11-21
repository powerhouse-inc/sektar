/**
 * The Trip document model. Each version is a named export, and
 * `Trip` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { tripUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { tripV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [tripV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const TripV1 = family.at(1);

export const Trip = TripV1;

export const tripUpgradeManifest = family.upgradeManifest;
