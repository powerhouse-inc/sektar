/**
 * The Invoice document model. Each version is a named export, and
 * `Invoice` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { invoiceUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { invoiceV1 } from "./v1/index.js";
import { invoiceV2 } from "./v2/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [invoiceV1, invoiceV2],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const InvoiceV1 = family.at(1);

export const InvoiceV2 = family.at(2);

export const Invoice = InvoiceV2;

export const invoiceUpgradeManifest = family.upgradeManifest;
