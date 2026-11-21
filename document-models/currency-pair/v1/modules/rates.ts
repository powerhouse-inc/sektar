/**
 * The Currency Pair rates operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { currencyPairModel } from "../definition.js";

export const RecordedRateInput = ph.input("RecordedRateInput", {
  fields: {
    id: ph.OID({ required: true }),
    date: ph.Date({ required: true }),
    rate: ph.Float({ required: true }),
  },
});

export const RecordRatesInput = ph.input("RecordRatesInput", {
  fields: {
    source: ph.String({ required: true }),
    fetchedAt: ph.DateTime({ required: true }),
    rates: ph.list(ph.ref(RecordedRateInput, { required: true }), {
      required: true,
    }),
  },
});

export const SetManualRateInput = ph.input("SetManualRateInput", {
  fields: {
    id: ph.OID({ required: true }),
    date: ph.Date({ required: true }),
    rate: ph.Float({ required: true }),
  },
});

export const RemoveRateInput = ph.input("RemoveRateInput", {
  fields: { date: ph.Date({ required: true }) },
});

export const currencyPairRates = currencyPairModel.module("rates", {
  description: "The daily rates",
  operations: (scopes) => ({
    recordRates: scopes.global({
      description:
        "Record fetched rates, one per day; a day entered by hand is kept",
      input: RecordRatesInput,
      errors: {
        PairNotSetError: {
          code: "PAIR_NOT_SET",
          description: "The pair has no currencies yet",
        },
        EmptyRatesError: {
          code: "EMPTY_RATES",
          description: "The batch holds no rates",
        },
        InvalidRateError: {
          code: "INVALID_RATE",
          description: "A rate is zero or negative",
        },
        DuplicateDateError: {
          code: "DUPLICATE_DATE",
          description: "The batch holds the same day twice",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: {
            DuplicateDateError,
            EmptyRatesError,
            InvalidRateError,
            PairNotSetError,
          },
        },
      ) {
        if (!state.base || !state.quote)
          throw new PairNotSetError("Name the two currencies first");
        if (action.input.rates.length === 0)
          throw new EmptyRatesError("Nothing to record");
        const days = new Set<string>();
        for (const r of action.input.rates) {
          if (r.rate <= 0)
            throw new InvalidRateError(
              `A rate must be above zero (${r.date.slice(0, 10)})`,
            );
          const day = `${r.date.slice(0, 10)}T00:00:00.000Z`;
          if (days.has(day))
            throw new DuplicateDateError(
              `${day.slice(0, 10)} is in the batch twice`,
            );
          days.add(day);
        }
        for (const r of action.input.rates) {
          const day = `${r.date.slice(0, 10)}T00:00:00.000Z`;
          const held = state.rates.find((x) => x.date === day);
          if (!held) {
            state.rates.push({
              id: r.id,
              date: day,
              rate: r.rate,
              source: action.input.source,
              manual: false,
            });
          } else if (!held.manual) {
            held.rate = r.rate;
            held.source = action.input.source;
          }
        }
        state.rates.sort((a, b) => a.date.localeCompare(b.date));
        state.lastFetchedAt = action.input.fetchedAt;
      },
    }),
    setManualRate: scopes.global({
      description: "Enter or correct the rate of one day by hand",
      input: SetManualRateInput,
      errors: {
        ManualPairNotSetError: {
          code: "MANUAL_PAIR_NOT_SET",
          description: "The pair has no currencies yet",
        },
        InvalidManualRateError: {
          code: "INVALID_MANUAL_RATE",
          description: "The rate is zero or negative",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { InvalidManualRateError, ManualPairNotSetError } },
      ) {
        if (!state.base || !state.quote)
          throw new ManualPairNotSetError("Name the two currencies first");
        if (action.input.rate <= 0)
          throw new InvalidManualRateError("A rate must be above zero");
        const day = `${action.input.date.slice(0, 10)}T00:00:00.000Z`;
        const held = state.rates.find((x) => x.date === day);
        if (held) {
          held.rate = action.input.rate;
          held.source = "Manual";
          held.manual = true;
        } else {
          state.rates.push({
            id: action.input.id,
            date: day,
            rate: action.input.rate,
            source: "Manual",
            manual: true,
          });
          state.rates.sort((a, b) => a.date.localeCompare(b.date));
        }
      },
    }),
    removeRate: scopes.global({
      description: "Remove the rate of one day",
      input: RemoveRateInput,
      errors: {
        RateNotFoundError: {
          code: "RATE_NOT_FOUND",
          description: "The pair holds no rate for that day",
        },
      },
      reduce(state, _input, { action, errors: { RateNotFoundError } }) {
        const day = `${action.input.date.slice(0, 10)}T00:00:00.000Z`;
        const index = state.rates.findIndex((x) => x.date === day);
        if (index === -1)
          throw new RateNotFoundError(`No rate for ${day.slice(0, 10)}`);
        state.rates.splice(index, 1);
      },
    }),
  }),
});
