/**
 * Version 1 of the Integration model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { integrationModel } from "./definition.js";
import { integrationSetup } from "./modules/setup.js";
import { integrationLive } from "./modules/live.js";
import { integrationBackfill } from "./modules/backfill.js";
import { integrationReconciler } from "./modules/reconciler.js";
import { integrationLifecycle } from "./modules/lifecycle.js";

export const integrationV1 = integrationModel.version({
  modules: [
    integrationSetup,
    integrationLive,
    integrationBackfill,
    integrationReconciler,
    integrationLifecycle,
  ],
});
