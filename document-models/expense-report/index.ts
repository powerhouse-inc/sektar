/**
 * The Expense Report document model. Each version is a named export, and
 * `ExpenseReport` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { expenseReportUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { expenseReportV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [expenseReportV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const ExpenseReportV1 = family.at(1);

export const ExpenseReport = ExpenseReportV1;

export const expenseReportUpgradeManifest = family.upgradeManifest;
