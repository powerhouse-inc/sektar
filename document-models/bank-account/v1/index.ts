/**
 * Version 1 of the Bank Account model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { bankAccountModel } from "./definition.js";
import { bankAccountAccount } from "./modules/account.js";
import { bankAccountFeed } from "./modules/feed.js";

export const bankAccountV1 = bankAccountModel.version({
  modules: [bankAccountAccount, bankAccountFeed],
});
