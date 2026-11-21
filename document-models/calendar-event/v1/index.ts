/**
 * Version 1 of the Calendar Event model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { calendarEventModel } from "./definition.js";
import { calendarEventCapture } from "./modules/capture.js";

export const calendarEventV1 = calendarEventModel.version({
  modules: [calendarEventCapture],
});
