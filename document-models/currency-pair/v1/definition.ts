/**
 * Version 1 of the Currency Pair document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const RatePoint = ph.object("RatePoint", {
  fields: {
    id: ph.OID({ required: true }),
    date: ph.Date({
      required: true,
      description: "The day the rate applies to, at midnight UTC",
    }),
    rate: ph.Float({
      required: true,
      description: "How many quote one base is worth",
    }),
    source: ph.String({ description: "Where the rate comes from, e.g. ECB" }),
    manual: ph.Boolean({
      required: true,
      description: "Entered by hand: a fetched rate never overwrites it",
    }),
  },
});

export const CurrencyPairState = ph.object("CurrencyPairState", {
  fields: {
    base: ph.String({ description: "The currency converted from, e.g. USD" }),
    quote: ph.String({
      description:
        "The currency converted to: the main currency of the books, e.g. EUR",
    }),
    rates: ph.list(ph.ref(RatePoint, { required: true }), {
      required: true,
      description: "One rate per day, the oldest first",
    }),
    lastFetchedAt: ph.DateTime(),
  },
});

export const currencyPairModel = defineDocumentModel({
  id: "sektar/currency-pair",
  name: "Currency Pair",
  description:
    "The daily rates that convert one currency into the main currency of the books.",
  extension: "fx",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: CurrencyPairState,
      initialValue: {
        base: null,
        quote: null,
        rates: [],
        lastFetchedAt: null,
      },
    },
  },
});
