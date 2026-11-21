/**
 * The Books Settings currency operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { booksSettingsModel } from "../definition.js";

export const SetBaseCurrencyInput = ph.input("SetBaseCurrencyInput", {
  fields: {
    currency: ph.String({ required: true }),
    changedAt: ph.DateTime({ required: true }),
  },
});

export const booksSettingsCurrency = booksSettingsModel.module("currency", {
  description: "The main currency of the books",
  operations: (scopes) => ({
    setBaseCurrency: scopes.global({
      description: "Choose the currency the totals are shown in",
      input: SetBaseCurrencyInput,
      errors: {
        InvalidCurrencyError: {
          code: "INVALID_CURRENCY",
          description: "The currency is not a three-letter ISO 4217 code",
        },
      },
      reduce(state, _input, { action, errors: { InvalidCurrencyError } }) {
        const code = action.input.currency.trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(code))
          throw new InvalidCurrencyError(
            `"${action.input.currency}" is not a three-letter currency code`,
          );
        state.baseCurrency = code;
        state.baseCurrencyChangedAt = action.input.changedAt;
      },
    }),
  }),
});
