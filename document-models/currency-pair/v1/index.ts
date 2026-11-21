/**
 * Version 1 of the Currency Pair model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { currencyPairModel } from "./definition.js";
import { currencyPairPair } from "./modules/pair.js";
import { currencyPairRates } from "./modules/rates.js";

export const currencyPairV1 = currencyPairModel.version({
  modules: [currencyPairPair, currencyPairRates],
});
