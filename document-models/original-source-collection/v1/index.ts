/**
 * Version 1 of the OriginalSourceCollection model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { originalSourceCollectionModel } from "./definition.js";
import { originalSourceCollectionCollection } from "./modules/collection.js";
import { originalSourceCollectionCapture } from "./modules/capture.js";
import { originalSourceCollectionIdentity } from "./modules/identity.js";
import { originalSourceCollectionClassify } from "./modules/classify.js";
import { originalSourceCollectionTasks } from "./modules/tasks.js";

export const originalSourceCollectionV1 = originalSourceCollectionModel.version(
  {
    modules: [
      originalSourceCollectionCollection,
      originalSourceCollectionCapture,
      originalSourceCollectionIdentity,
      originalSourceCollectionClassify,
      originalSourceCollectionTasks,
    ],
  },
);
