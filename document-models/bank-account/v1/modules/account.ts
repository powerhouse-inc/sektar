/**
 * The Bank Account account operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { AccountKind, bankAccountModel } from "../definition.js";

export const SetAccountDetailsInput = ph.input("SetAccountDetailsInput", {
  fields: {
    name: ph.String(),
    institution: ph.String(),
    iban: ph.String(),
    kind: ph.ref(AccountKind),
    currency: ph.String(),
    openingBalance: ph.Float(),
  },
});

export const CorrectCurrencyInput = ph.input("CorrectCurrencyInput", {
  fields: {
    currency: ph.String({
      required: true,
      description: "The currency the account is really in (ISO 4217)",
    }),
  },
});

export const RecordBankBalanceInput = ph.input("RecordBankBalanceInput", {
  fields: {
    amount: ph.Float({
      required: true,
      description: "The booked balance the bank reports",
    }),
    currency: ph.String({
      description: "The currency the bank gave for it, when it gave one",
    }),
    readAt: ph.DateTime({
      required: true,
      description: "When it was read from the bank",
    }),
    kind: ph.String({
      description: "Which balance the bank gave, e.g. ITBD or CLBD",
    }),
  },
});

export const bankAccountAccount = bankAccountModel.module("account", {
  description: "Identity of the account",
  operations: (scopes) => ({
    setAccountDetails: scopes.global({
      input: SetAccountDetailsInput,
      errors: {
        CurrencyLockedError: {
          code: "CURRENCY_LOCKED",
          description:
            "The account already holds transactions in another currency",
        },
      },
      reduce(state, _input, { action, errors: { CurrencyLockedError } }) {
        if (action.input.name !== undefined) state.name = action.input.name;
        if (action.input.institution !== undefined)
          state.institution = action.input.institution;
        if (action.input.iban !== undefined) state.iban = action.input.iban;
        if (action.input.kind !== undefined && action.input.kind !== null)
          state.kind = action.input.kind;
        if (
          action.input.currency !== undefined &&
          action.input.currency !== null
        ) {
          if (
            state.transactions.length > 0 &&
            action.input.currency !== state.currency
          ) {
            throw new CurrencyLockedError(
              "The currency cannot change once transactions exist",
            );
          }
          state.currency = action.input.currency;
        }
        if (
          action.input.openingBalance !== undefined &&
          action.input.openingBalance !== null
        )
          state.openingBalance = action.input.openingBalance;
      },
    }),
    correctCurrency: scopes.global({
      description:
        "Correct the currency the account was filed under. The amounts stay as they are: only what they are amounts of changes.",
      input: CorrectCurrencyInput,
      errors: {
        InvalidAccountCurrencyError: {
          code: "INVALID_ACCOUNT_CURRENCY",
          description: "The currency is not a three-letter ISO 4217 code",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { InvalidAccountCurrencyError } },
      ) {
        const code = action.input.currency.trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(code))
          throw new InvalidAccountCurrencyError(
            `"${action.input.currency}" is not a three-letter currency code`,
          );
        state.currency = code;
      },
    }),
    recordBankBalance: scopes.global({
      description:
        "Record the booked balance the bank reports, and set the opening balance so the account adds up to it. The imported transactions rarely reach back to the day the account was opened, so their sum alone is not the balance.",
      input: RecordBankBalanceInput,
      errors: {
        BalanceCurrencyMismatchError: {
          code: "BALANCE_CURRENCY_MISMATCH",
          description:
            "The bank reports the balance in another currency than the account is filed under",
        },
        StaleBalanceError: {
          code: "STALE_BALANCE",
          description:
            "The account already holds a later reading of its balance",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { BalanceCurrencyMismatchError, StaleBalanceError } },
      ) {
        const currency = action.input.currency?.trim().toUpperCase();
        if (currency && currency !== state.currency)
          throw new BalanceCurrencyMismatchError(
            `The bank reports a balance in ${currency}; the account is in ${state.currency}`,
          );
        if (state.bankBalance && action.input.readAt < state.bankBalance.readAt)
          throw new StaleBalanceError(
            "The account already holds a later reading of its balance",
          );
        // What the account adds up to: its booked transactions that count (a pending
        // one is not booked yet, an excluded one is left out), in cents so the sum
        // carries no float error into the opening balance.
        const counted = state.transactions
          .filter((t) => t.status !== "EXCLUDED" && t.status !== "PENDING")
          .reduce((sum, t) => sum + Math.round(t.amount * 100), 0);
        state.openingBalance =
          (Math.round(action.input.amount * 100) - counted) / 100;
        state.bankBalance = {
          amount: action.input.amount,
          readAt: action.input.readAt,
          kind: action.input.kind || null,
        };
      },
    }),
  }),
});
