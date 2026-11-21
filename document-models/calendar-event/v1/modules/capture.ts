/**
 * The Calendar Event capture operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  calendarEventModel,
  CalendarEventResponse,
  CalendarEventStatus,
} from "../definition.js";
import { OtherEventError } from "../errors.js";

export const CalendarEventCalendarInput = ph.input(
  "CalendarEventCalendarInput",
  {
    fields: {
      id: ph.String({ required: true }),
      name: ph.String(),
      account: ph.String(),
    },
  },
);

export const CalendarEventTimeInput = ph.input("CalendarEventTimeInput", {
  fields: { at: ph.DateTime(), date: ph.String(), timeZone: ph.String() },
});

export const CalendarEventPersonInput = ph.input("CalendarEventPersonInput", {
  fields: { email: ph.String(), name: ph.String() },
});

export const CalendarEventAttendeeInput = ph.input(
  "CalendarEventAttendeeInput",
  {
    fields: {
      email: ph.String({ required: true }),
      name: ph.String(),
      response: ph.ref(CalendarEventResponse, { required: true }),
      optional: ph.Boolean(),
      organizer: ph.Boolean(),
      self: ph.Boolean(),
    },
  },
);

export const CaptureEventInput = ph.input("CaptureEventInput", {
  fields: {
    externalId: ph.String({ required: true }),
    uid: ph.String(),
    recurrenceId: ph.String(),
    calendar: ph.ref(CalendarEventCalendarInput),
    source: ph.String({ required: true }),
    sourceId: ph.String(),
    sourceUrl: ph.String(),
    summary: ph.String(),
    description: ph.String(),
    location: ph.String(),
    meetingUrl: ph.String(),
    start: ph.ref(CalendarEventTimeInput),
    end: ph.ref(CalendarEventTimeInput),
    allDay: ph.Boolean({ required: true }),
    status: ph.ref(CalendarEventStatus, { required: true }),
    busy: ph.Boolean(),
    organizer: ph.ref(CalendarEventPersonInput),
    attendees: ph.list(ph.ref(CalendarEventAttendeeInput, { required: true })),
    recurrence: ph.list(ph.String({ required: true })),
    sourceUpdatedAt: ph.DateTime(),
    capturedAt: ph.DateTime({ required: true }),
  },
});

export const calendarEventCapture = calendarEventModel.module("capture", {
  description: "Taking the provider's version of the event",
  operations: (scopes) => ({
    captureEvent: scopes.global({
      input: CaptureEventInput,
      errors: {
        OtherEventError: {
          code: "OTHER_EVENT",
          description:
            "A capture for another event: an event document keeps its identity",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.externalId && state.externalId !== i.externalId)
          throw new OtherEventError(
            `This document is ${state.externalId}, not ${i.externalId}`,
          );
        const time = (
          t:
            | {
                at?: string | null;
                date?: string | null;
                timeZone?: string | null;
              }
            | null
            | undefined,
        ) =>
          t
            ? {
                at: t.at ?? null,
                date: t.date ?? null,
                timeZone: t.timeZone ?? null,
              }
            : null;
        state.externalId = i.externalId;
        state.uid = i.uid ?? null;
        state.recurrenceId = i.recurrenceId ?? null;
        state.calendar = i.calendar
          ? {
              id: i.calendar.id,
              name: i.calendar.name ?? null,
              account: i.calendar.account ?? null,
            }
          : null;
        state.source = i.source;
        state.sourceId = i.sourceId ?? null;
        state.sourceUrl = i.sourceUrl ?? null;
        state.summary = i.summary ?? null;
        state.description = i.description ?? null;
        state.location = i.location ?? null;
        state.meetingUrl = i.meetingUrl ?? null;
        state.start = time(i.start);
        state.end = time(i.end);
        state.allDay = i.allDay;
        state.status = i.status;
        state.busy = i.busy ?? true;
        state.organizer = i.organizer
          ? { email: i.organizer.email ?? null, name: i.organizer.name ?? null }
          : null;
        const seen = new Set();
        state.attendees = (i.attendees ?? []).flatMap((a) => {
          const key = a.email.trim().toLowerCase();
          if (!key || seen.has(key)) return [];
          seen.add(key);
          return [
            {
              id: key,
              email: a.email.trim(),
              name: a.name ?? null,
              response: a.response,
              optional: a.optional ?? false,
              organizer: a.organizer ?? false,
              self: a.self ?? false,
            },
          ];
        });
        state.recurrence = i.recurrence ?? [];
        state.sourceUpdatedAt = i.sourceUpdatedAt ?? null;
        state.capturedAt = i.capturedAt;
      },
    }),
  }),
});
