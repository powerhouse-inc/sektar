/**
 * The Integration live operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { integrationModel, IntervalUnit } from "../definition.js";

export const SetLiveEnabledInput = ph.input("SetLiveEnabledInput", {
  fields: { enabled: ph.Boolean({ required: true }) },
});

export const SetLiveIntervalInput = ph.input("SetLiveIntervalInput", {
  fields: {
    value: ph.Int({ required: true }),
    unit: ph.ref(IntervalUnit, { required: true }),
  },
});

export const integrationLive = integrationModel.module("live", {
  description: "Live updates: on or off, and how often",
  operations: (scopes) => ({
    setLiveEnabled: scopes.global({
      input: SetLiveEnabledInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
      },
      reduce(state, _input, { action, errors: { NotInitializedError } }) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        state.intent.live.enabled = action.input.enabled;
        state.intent.generation += 1;
      },
    }),
    setLiveInterval: scopes.global({
      input: SetLiveIntervalInput,
      errors: {
        NotInitializedError: {
          code: "NOT_INITIALIZED",
          description: "The integration's kind is set first (INITIALIZE)",
        },
        InvalidIntervalError: {
          code: "INVALID_INTERVAL",
          description: "An interval is at least one unit",
        },
      },
      reduce(
        state,
        _input,
        { action, errors: { InvalidIntervalError, NotInitializedError } },
      ) {
        if (!state.kind)
          throw new NotInitializedError("Set up the integration first");
        if (!Number.isInteger(action.input.value) || action.input.value < 1)
          throw new InvalidIntervalError(
            `${action.input.value} is not a whole number of at least 1`,
          );
        state.intent.live.every = {
          value: action.input.value,
          unit: action.input.unit,
        };
        state.intent.generation += 1;
      },
    }),
  }),
});
