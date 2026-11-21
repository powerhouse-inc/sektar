/**
 * Version 1 of the OriginalSourceQueue model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { originalSourceQueueModel } from "./definition.js";
import { originalSourceQueueDefinition } from "./modules/definition.js";
import { originalSourceQueueLifecycle } from "./modules/lifecycle.js";
import { originalSourceQueueAdvance } from "./modules/advance.js";
import { originalSourceQueueCollections } from "./modules/collections.js";
import { originalSourceQueueErrors } from "./modules/errors.js";
import { originalSourceQueueMemory } from "./modules/memory.js";
import { originalSourceQueueMeta } from "./modules/meta.js";

export const originalSourceQueueV1 = originalSourceQueueModel.version({
  modules: [
    originalSourceQueueDefinition,
    originalSourceQueueLifecycle,
    originalSourceQueueAdvance,
    originalSourceQueueCollections,
    originalSourceQueueErrors,
    originalSourceQueueMemory,
    originalSourceQueueMeta,
  ],
});
