/**
 * Version 1 of the Contact model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { contactModel } from "./definition.js";
import { contactProfile } from "./modules/profile.js";
import { contactPeople } from "./modules/people.js";
import { contactLifecycle } from "./modules/lifecycle.js";

export const contactV1 = contactModel.version({
  modules: [contactProfile, contactPeople, contactLifecycle],
});
