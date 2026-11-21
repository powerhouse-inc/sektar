/**
 * The Invoice currency operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { invoiceModel } from "../definition.js";
import {
  InvalidCurrencyError,
  InvalidRateError,
  InvoiceNotDraftError,
  RateNotFoundError,
} from "../errors.js";

import { code, isCurrencyCode, repriceLines, text } from "../rules.js";

export const SetCurrencyInput = ph.input("SetCurrencyInput", {
  fields: { currency: ph.String(), vatCurrency: ph.String() },
});

export const SetExchangeRateInput = ph.input("SetExchangeRateInput", {
  fields: {
    base: ph.String({ required: true }),
    quote: ph.String({ required: true }),
    rate: ph.Float({ required: true }),
    date: ph.DateTime(),
    source: ph.String(),
  },
});

export const RemoveExchangeRateInput = ph.input("RemoveExchangeRateInput", {
  fields: {
    base: ph.String({ required: true }),
    quote: ph.String({ required: true }),
  },
});

export const invoiceCurrency = invoiceModel.module("currency", {
  description: "Invoice and VAT currencies, exchange rates",
  operations: (scopes) => ({
    setCurrency: scopes.global({
      description: "Sets the invoice currency and the VAT accounting currency",
      input: SetCurrencyInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        InvalidCurrencyError: {
          code: "INVALID_CURRENCY",
          description:
            "Not an ISO 4217 code, or the VAT currency equals the invoice currency",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "The currency is fixed once the invoice is issued",
          );
        const currency =
          action.input.currency === undefined || action.input.currency === null
            ? state.currency
            : code(action.input.currency);
        const vatCurrency =
          action.input.vatCurrency === undefined
            ? state.vatCurrency
            : code(action.input.vatCurrency);
        if (!isCurrencyCode(currency))
          throw new InvalidCurrencyError(
            "The currency must be an ISO 4217 code, such as EUR",
          );
        if (
          vatCurrency !== null &&
          vatCurrency !== undefined &&
          !isCurrencyCode(vatCurrency)
        )
          throw new InvalidCurrencyError(
            "The VAT currency must be an ISO 4217 code, such as EUR",
          );
        if (vatCurrency === currency)
          throw new InvalidCurrencyError(
            "The VAT currency is only set when it differs from the invoice currency",
          );
        state.currency = currency;
        state.vatCurrency = vatCurrency ?? null;
        repriceLines(state);
      },
    }),
    setExchangeRate: scopes.global({
      description:
        "Adds or replaces the rate for a currency pair: 1 base = rate quote",
      input: SetExchangeRateInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        InvalidRateError: {
          code: "INVALID_RATE",
          description:
            "The rate must be positive between two different ISO 4217 currencies",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "Exchange rates are fixed once the invoice is issued",
          );
        const base = code(i.base);
        const quote = code(i.quote);
        if (!isCurrencyCode(base) || !isCurrencyCode(quote) || base === quote)
          throw new InvalidRateError(
            "A rate links two different ISO 4217 currencies",
          );
        if (!Number.isFinite(i.rate) || i.rate <= 0)
          throw new InvalidRateError("The rate must be positive");
        const kept = state.exchangeRates.filter(
          (r) =>
            !(
              (r.base === base && r.quote === quote) ||
              (r.base === quote && r.quote === base)
            ),
        );
        kept.push({
          base,
          quote,
          rate: i.rate,
          date: i.date ?? null,
          source: text(i.source),
        });
        state.exchangeRates = kept;
        repriceLines(state);
      },
    }),
    removeExchangeRate: scopes.global({
      description: "Removes the rate for a currency pair (either direction)",
      input: RemoveExchangeRateInput,
      errors: {
        InvoiceNotDraftError: {
          code: "INVOICE_NOT_DRAFT",
          description: "Only a draft can change",
        },
        RateNotFoundError: {
          code: "RATE_NOT_FOUND",
          description: "No rate for that pair",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT")
          throw new InvoiceNotDraftError(
            "Exchange rates are fixed once the invoice is issued",
          );
        const base = code(action.input.base);
        const quote = code(action.input.quote);
        const index = state.exchangeRates.findIndex(
          (r) =>
            (r.base === base && r.quote === quote) ||
            (r.base === quote && r.quote === base),
        );
        if (index < 0) throw new RateNotFoundError("No rate for that pair");
        state.exchangeRates.splice(index, 1);
      },
    }),
  }),
});
