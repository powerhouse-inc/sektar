/**
 * Version 1 of the Calendar Event document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const CalendarEventCalendar = ph.object("CalendarEventCalendar", {
  fields: {
    id: ph.String({
      required: true,
      description: "The provider's calendar id",
    }),
    name: ph.String(),
    account: ph.String({
      description:
        "The account the calendar belongs to, e.g. the Google address",
    }),
  },
});

export const CalendarEventTime = ph.object("CalendarEventTime", {
  fields: {
    at: ph.DateTime({ description: "A moment, for an event with times" }),
    date: ph.String({
      description:
        "A date (yyyy-mm-dd), for a whole-day event: the Date scalar takes a date-time",
    }),
    timeZone: ph.String({
      description: "The zone the event was planned in, e.g. Europe/Brussels",
    }),
  },
});

export const CalendarEventStatus = ph.enum("CalendarEventStatus", {
  values: ["CONFIRMED", "TENTATIVE", "CANCELLED"],
});

export const CalendarEventPerson = ph.object("CalendarEventPerson", {
  fields: { email: ph.String(), name: ph.String() },
});

export const CalendarEventResponse = ph.enum("CalendarEventResponse", {
  values: ["NEEDS_ACTION", "ACCEPTED", "DECLINED", "TENTATIVE"],
});

export const CalendarEventAttendee = ph.object("CalendarEventAttendee", {
  fields: {
    id: ph.OID({ required: true, description: "The address in lower case" }),
    email: ph.String({ required: true }),
    name: ph.String(),
    response: ph.ref(CalendarEventResponse, { required: true }),
    optional: ph.Boolean({ required: true }),
    organizer: ph.Boolean({ required: true }),
    self: ph.Boolean({
      required: true,
      description: "The account the calendar belongs to",
    }),
  },
});

export const CalendarEventState = ph.object("CalendarEventState", {
  fields: {
    externalId: ph.String({
      description:
        "The identity imports deduplicate on: cal:<account>:<UID>[:<recurrence-id>]",
    }),
    uid: ph.String({ description: "The iCalendar UID (Google: iCalUID)" }),
    recurrenceId: ph.String({
      description:
        "For a changed occurrence of a series: the original start it replaces",
    }),
    calendar: ph.ref(CalendarEventCalendar, {
      description: "The calendar the event is on",
    }),
    source: ph.String({
      description: "Where it came from: google, microsoft, caldav",
    }),
    sourceId: ph.String({ description: "The provider's own id of the event" }),
    sourceUrl: ph.String({ description: "The event on the provider's site" }),
    summary: ph.String(),
    description: ph.String(),
    location: ph.String(),
    meetingUrl: ph.String({
      description: "A video meeting link (Meet, Zoom, Teams)",
    }),
    start: ph.ref(CalendarEventTime),
    end: ph.ref(CalendarEventTime),
    allDay: ph.Boolean({
      required: true,
      description:
        "A whole-day event: start and end are dates, the end exclusive",
    }),
    status: ph.ref(CalendarEventStatus, { required: true }),
    busy: ph.Boolean({
      required: true,
      description: "Busy or free in the person's availability",
    }),
    organizer: ph.ref(CalendarEventPerson),
    attendees: ph.list(ph.ref(CalendarEventAttendee, { required: true }), {
      required: true,
    }),
    recurrence: ph.list(ph.String({ required: true }), {
      required: true,
      description: "How a series repeats: its RRULE, EXDATE and RDATE lines",
    }),
    sourceUpdatedAt: ph.DateTime({
      description: "When the provider last changed the event",
    }),
    capturedAt: ph.DateTime({
      description: "When this document last took the provider's version",
    }),
  },
});

export const calendarEventModel = defineDocumentModel({
  id: "sektar/calendar-event",
  name: "Calendar Event",
  description:
    "One calendar event as an integration brought it in: title, when, where, who and how it repeats, the calendar it is on and where it came from. Re-imports update it; a cancelled event stays, marked cancelled.",
  extension: "evt",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.app" },

  scopes: {
    global: {
      schema: CalendarEventState,
      initialValue: {
        externalId: null,
        uid: null,
        recurrenceId: null,
        calendar: null,
        source: null,
        sourceId: null,
        sourceUrl: null,
        summary: null,
        description: null,
        location: null,
        meetingUrl: null,
        start: null,
        end: null,
        allDay: false,
        status: "CONFIRMED",
        busy: true,
        organizer: null,
        attendees: [],
        recurrence: [],
        sourceUpdatedAt: null,
        capturedAt: null,
      },
    },
  },
});
