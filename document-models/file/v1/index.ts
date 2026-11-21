/**
 * Version 1 of the File model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { fileModel } from "./definition.js";
import { fileContent } from "./modules/content.js";
import { fileRenditions } from "./modules/renditions.js";
import { fileTags } from "./modules/tags.js";
import { fileDisk } from "./modules/disk.js";

export const fileV1 = fileModel.version({
  modules: [fileContent, fileRenditions, fileTags, fileDisk],
});
