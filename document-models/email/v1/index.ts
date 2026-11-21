/**
 * Version 1 of the Email model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { emailModel } from "./definition.js";
import { emailMessage } from "./modules/message.js";
import { emailAttachments } from "./modules/attachments.js";
import { emailTriage } from "./modules/triage.js";

export const emailV1 = emailModel.version({
  modules: [emailMessage, emailAttachments, emailTriage],
});
