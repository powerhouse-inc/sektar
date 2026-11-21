/**
 * Version 1 of the Invoice model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { invoiceModel } from "./definition.js";
import { invoiceDetails } from "./modules/details.js";
import { invoiceLines } from "./modules/lines.js";
import { invoiceLifecycle } from "./modules/lifecycle.js";

export const invoiceV1 = invoiceModel.version({
  modules: [invoiceDetails, invoiceLines, invoiceLifecycle],
});
