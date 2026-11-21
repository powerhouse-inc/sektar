/**
 * Version 2 of the Invoice model. To add version 3, copy this
 * directory to `v3`, set `version: 3` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { invoiceModel } from "./definition.js";
import { invoiceHeader } from "./modules/header.js";
import { invoiceParties } from "./modules/parties.js";
import { invoiceCurrency } from "./modules/currency.js";
import { invoiceLines } from "./modules/lines.js";
import { invoiceVat } from "./modules/vat.js";
import { invoicePayment } from "./modules/payment.js";
import { invoiceAttachments } from "./modules/attachments.js";
import { invoiceLifecycle } from "./modules/lifecycle.js";

export const invoiceV2 = invoiceModel.version({
  modules: [
    invoiceHeader,
    invoiceParties,
    invoiceCurrency,
    invoiceLines,
    invoiceVat,
    invoicePayment,
    invoiceAttachments,
    invoiceLifecycle,
  ],
});
