/**
 * Version 1 of the Books Settings model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { booksSettingsModel } from "./definition.js";
import { booksSettingsCurrency } from "./modules/currency.js";

export const booksSettingsV1 = booksSettingsModel.version({
  modules: [booksSettingsCurrency],
});
