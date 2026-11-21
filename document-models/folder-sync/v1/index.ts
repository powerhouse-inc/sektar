/**
 * Version 1 of the Folder Sync model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { folderSyncModel } from "./definition.js";
import { folderSyncMapping } from "./modules/mapping.js";
import { folderSyncSync } from "./modules/sync.js";
import { folderSyncRunner } from "./modules/runner.js";

export const folderSyncV1 = folderSyncModel.version({
  modules: [folderSyncMapping, folderSyncSync, folderSyncRunner],
});
