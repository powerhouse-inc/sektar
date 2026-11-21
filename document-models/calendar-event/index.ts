/**
 * The Calendar Event document model. Each version is a named export, and
 * `CalendarEvent` is the latest one.
 */
import { defineDocumentModelFamily, materialize } from "document-model";
import { calendarEventUpgradeManifest as declaredUpgradeManifest } from "./upgrades/index.js";
import { calendarEventV1 } from "./v1/index.js";

const family = materialize(
  defineDocumentModelFamily({
    versions: [calendarEventV1],
    upgradeManifest: declaredUpgradeManifest,
  }),
);

export const CalendarEventV1 = family.at(1);

export const CalendarEvent = CalendarEventV1;

export const calendarEventUpgradeManifest = family.upgradeManifest;
