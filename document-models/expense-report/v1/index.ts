/**
 * Version 1 of the Expense Report model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { expenseReportModel } from "./definition.js";
import { expenseReportItems } from "./modules/items.js";
import { expenseReportApproval } from "./modules/approval.js";

export const expenseReportV1 = expenseReportModel.version({
  modules: [expenseReportItems, expenseReportApproval],
});
