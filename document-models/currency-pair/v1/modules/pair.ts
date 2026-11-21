/**
 * The Currency Pair pair operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { currencyPairModel } from "../definition.js";

export const SetPairInput = ph.input("SetPairInput", {
  fields: {
    base: ph.String({ required: true }),
    quote: ph.String({ required: true }),
  },
});

export const currencyPairPair = currencyPairModel.module("pair", {
  description: "Which two currencies the rates are for",
  operations: (scopes) => ({
    setPair: scopes.global({
      description: "Name the two currencies",
      input: SetPairInput,
      errors: {
        InvalidPairCurrencyError: {
          code: "INVALID_PAIR_CURRENCY",
          description:
            "A currency of the pair is not a three-letter ISO 4217 code",
        },
        SameCurrencyError: {
          code: "SAME_CURRENCY",
          description: "Base and quote are the same currency",
        },
        PairLockedError: {
          code: "PAIR_LOCKED",
          description: "The pair already holds rates for other currencies",
        },
      },
      reduce(
        state,
        _input,
        {
          action,
          errors: {
            InvalidPairCurrencyError,
            PairLockedError,
            SameCurrencyError,
          },
        },
      ) {
        const base = action.input.base.trim().toUpperCase();
        const quote = action.input.quote.trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(base) || !/^[A-Z]{3}$/.test(quote))
          throw new InvalidPairCurrencyError(
            `"${action.input.base}" and "${action.input.quote}" must be three-letter currency codes`,
          );
        if (base === quote)
          throw new SameCurrencyError("A currency needs no rate to itself");
        if (
          state.rates.length > 0 &&
          (state.base !== base || state.quote !== quote)
        )
          throw new PairLockedError(
            "The pair cannot change once it holds rates",
          );
        state.base = base;
        state.quote = quote;
      },
    }),
  }),
});
