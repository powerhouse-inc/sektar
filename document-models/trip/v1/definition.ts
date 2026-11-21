/**
 * Version 1 of the Trip document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const TripPurposeKind = ph.enum("TripPurposeKind", {
  values: [
    "CLIENT_VISIT",
    "CONFERENCE",
    "OFFSITE",
    "WORKSHOP",
    "SALES",
    "TRAINING",
    "OTHER",
  ],
});

export const TripStatus = ph.enum("TripStatus", {
  values: ["PLANNED", "BOOKED", "COMPLETED", "CANCELLED"],
});

export const TripTraveler = ph.object("TripTraveler", {
  fields: { name: ph.String(), email: ph.String() },
});

export const TripDestination = ph.object("TripDestination", {
  fields: {
    id: ph.OID({ required: true }),
    city: ph.String({ required: true }),
    country: ph.String({ description: "ISO 3166-1 alpha-2" }),
    arriveOn: ph.Date(),
    leaveOn: ph.Date(),
  },
});

export const TripBilling = ph.object("TripBilling", {
  fields: {
    billable: ph.Boolean({ required: true }),
    customerId: ph.PHID(),
    customerName: ph.String(),
  },
});

export const TripTransportMode = ph.enum("TripTransportMode", {
  values: [
    "FLIGHT",
    "TRAIN",
    "CAR",
    "TAXI",
    "RIDE_HAIL",
    "BUS",
    "FERRY",
    "PUBLIC_TRANSPORT",
    "PARKING",
    "OTHER",
  ],
});

export const TripCost = ph.object("TripCost", {
  description:
    "A cost, in the currency it was paid in and in the trip's currency",
  fields: {
    amount: ph.Float({ required: true }),
    currency: ph.String({ required: true }),
    converted: ph.Float({
      description: "The amount in the trip's currency, when it differs",
    }),
  },
});

export const TripInvoiceLink = ph.object("TripInvoiceLink", {
  description: "The invoice line a cost was billed on with",
  fields: {
    invoiceId: ph.PHID({ required: true }),
    lineId: ph.OID(),
    number: ph.String(),
  },
});

export const TripTransport = ph.object("TripTransport", {
  fields: {
    id: ph.OID({ required: true }),
    mode: ph.ref(TripTransportMode, { required: true }),
    carrier: ph.String({
      description: "The airline, the railway, the taxi company",
    }),
    number: ph.String({ description: "The flight or train number" }),
    from: ph.String(),
    to: ph.String(),
    departAt: ph.DateTime(),
    arriveAt: ph.DateTime(),
    bookingReference: ph.String({ description: "The booking or PNR code" }),
    seat: ph.String(),
    cost: ph.ref(TripCost),
    invoice: ph.ref(TripInvoiceLink),
    note: ph.String(),
  },
});

export const TripStay = ph.object("TripStay", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String({ required: true }),
    address: ph.String(),
    city: ph.String(),
    checkIn: ph.Date(),
    checkOut: ph.Date(),
    bookingReference: ph.String(),
    bookedVia: ph.String({
      description: "Through whom it was booked: Booking.com, Airbnb, the hotel",
    }),
    cost: ph.ref(TripCost),
    invoice: ph.ref(TripInvoiceLink),
    note: ph.String(),
  },
});

export const TripMealKind = ph.enum("TripMealKind", {
  values: [
    "BREAKFAST",
    "LUNCH",
    "DINNER",
    "COFFEE",
    "DRINKS",
    "SNACK",
    "OTHER",
  ],
});

export const TripMeal = ph.object("TripMeal", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripMealKind, { required: true }),
    venue: ph.String(),
    at: ph.DateTime(),
    attendees: ph.String({
      description: "With whom: a client dinner, the team",
    }),
    cost: ph.ref(TripCost),
    invoice: ph.ref(TripInvoiceLink),
    note: ph.String(),
  },
});

export const TripExtraKind = ph.enum("TripExtraKind", {
  values: [
    "EVENT_TICKET",
    "COWORKING",
    "CONNECTIVITY",
    "VISA",
    "INSURANCE",
    "SUPPLIES",
    "OTHER",
  ],
});

export const TripExtra = ph.object("TripExtra", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripExtraKind, { required: true }),
    description: ph.String({ required: true }),
    at: ph.DateTime(),
    cost: ph.ref(TripCost),
    invoice: ph.ref(TripInvoiceLink),
    note: ph.String(),
  },
});

export const TripAttachmentRole = ph.enum("TripAttachmentRole", {
  values: ["BOOKING", "TICKET", "RECEIPT", "INVOICE", "ITINERARY", "OTHER"],
});

export const TripAttachment = ph.object("TripAttachment", {
  fields: {
    id: ph.OID({ required: true }),
    itemId: ph.OID({
      description:
        "The transport leg, stay, meal or extra it belongs to; none for the trip as a whole",
    }),
    role: ph.ref(TripAttachmentRole, { required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    ref: ph.String(),
    sizeBytes: ph.Int(),
    documentId: ph.PHID({
      description: "The document it is kept in: an email or a File",
    }),
    addedAt: ph.DateTime({ required: true }),
  },
});

export const TripSourceKind = ph.enum("TripSourceKind", {
  values: ["EMAIL", "INVOICE_LINE", "FILE", "CALENDAR", "MANUAL"],
});

export const TripSource = ph.object("TripSource", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripSourceKind, { required: true }),
    documentId: ph.PHID(),
    lineId: ph.OID(),
    label: ph.String(),
    at: ph.DateTime(),
  },
});

export const TripState = ph.object("TripState", {
  fields: {
    title: ph.String({
      description: "What the trip is called, e.g. Copenhagen – Sky offsite",
    }),
    purpose: ph.String({
      description: "Why the trip is made: the meeting, the event, the client",
    }),
    purposeKind: ph.ref(TripPurposeKind),
    status: ph.ref(TripStatus, { required: true }),
    startDate: ph.Date({ description: "The first and last day away" }),
    endDate: ph.Date(),
    traveler: ph.ref(TripTraveler),
    destinations: ph.list(ph.ref(TripDestination, { required: true }), {
      required: true,
    }),
    billing: ph.ref(TripBilling, {
      description: "Who pays: the customer the costs are billed on to",
    }),
    currency: ph.String({
      required: true,
      description: "The currency the trip is reported in",
    }),
    transport: ph.list(ph.ref(TripTransport, { required: true }), {
      required: true,
    }),
    stays: ph.list(ph.ref(TripStay, { required: true }), { required: true }),
    meals: ph.list(ph.ref(TripMeal, { required: true }), { required: true }),
    extras: ph.list(ph.ref(TripExtra, { required: true }), { required: true }),
    attachments: ph.list(ph.ref(TripAttachment, { required: true }), {
      required: true,
    }),
    sources: ph.list(ph.ref(TripSource, { required: true }), {
      required: true,
      description:
        "Where what is known about the trip came from: mails, invoice lines, files",
    }),
    notes: ph.String(),
  },
});

export const tripModel = defineDocumentModel({
  id: "sektar/trip",
  name: "Trip",
  description:
    "A business trip: why, when and where, the transport, the stays, the meals and the other costs, with the bookings and receipts behind them and the invoice lines they were billed on with.",
  extension: "trip",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.app" },

  scopes: {
    global: {
      schema: TripState,
      initialValue: {
        title: null,
        purpose: null,
        purposeKind: null,
        status: "PLANNED",
        startDate: null,
        endDate: null,
        traveler: null,
        destinations: [],
        billing: null,
        currency: "EUR",
        transport: [],
        stays: [],
        meals: [],
        extras: [],
        attachments: [],
        sources: [],
        notes: null,
      },
    },
  },
});
