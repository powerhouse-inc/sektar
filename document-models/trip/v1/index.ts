/**
 * Version 1 of the Trip model. To add version 2, copy this
 * directory to `v2`, set `version: 2` in its `definition.ts`, and list the
 * new version in `../index.ts` and in `../upgrades/index.ts`.
 */
import { tripModel } from "./definition.js";
import { tripTrip } from "./modules/trip.js";
import { tripTransport } from "./modules/transport.js";
import { tripStays } from "./modules/stays.js";
import { tripMeals } from "./modules/meals.js";
import { tripExtras } from "./modules/extras.js";
import { tripDocuments } from "./modules/documents.js";

export const tripV1 = tripModel.version({
  modules: [
    tripTrip,
    tripTransport,
    tripStays,
    tripMeals,
    tripExtras,
    tripDocuments,
  ],
});
