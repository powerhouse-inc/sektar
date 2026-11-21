/**
 * Version 1 of the Currency Pair document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use CurrencyPairV1 and
 * DocumentOf<typeof CurrencyPairV1> from the model instead.
 */
import {
  PHDocumentController,
  createBaseState,
  defaultBaseState,
  type DocumentModelModule,
  type DocumentModelUtils,
  type GlobalStateOf,
  type LocalStateOf,
  type PHAuthState,
  type PHBaseState,
  type PHDocument,
  type PHDocumentState,
  type SignalDispatch,
} from "document-model";
import { CurrencyPairV1, currencyPairUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const CurrencyPair = CurrencyPairV1;

export const reducer = CurrencyPair.reducer;

export const actions = CurrencyPair.actions;

export const utils = { ...CurrencyPair.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Pair": "pair",
  "operation/1/SetPair": "SET_PAIR",
  "module/1/Rates": "rates",
  "operation/1/RecordRates": "RECORD_RATES",
  "operation/1/SetManualRate": "SET_MANUAL_RATE",
  "operation/1/RemoveRate": "REMOVE_RATE",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. CurrencyPair.documentModel.global has the code-first names.
 */
export const documentModel: typeof CurrencyPair.documentModel.global = {
  ...CurrencyPair.documentModel.global,
  specifications: CurrencyPair.documentModel.global.specifications.map(
    (specification) => ({
      ...specification,
      modules: specification.modules.map((module) => ({
        ...module,
        name:
          storedNames[`module/${specification.version}/${module.name}`] ??
          module.name,
        operations: module.operations.map((operation) => ({
          ...operation,
          name:
            storedNames[
              `operation/${specification.version}/${operation.name}`
            ] ?? operation.name,
        })),
      })),
    }),
  ),
};

export const { supportedVersions, latestVersion } = currencyPairUpgradeManifest;

export type CurrencyPairGlobalState = GlobalStateOf<typeof CurrencyPair>;

export type CurrencyPairLocalState = LocalStateOf<typeof CurrencyPair>;

export type CurrencyPairPHState = PHBaseState & {
  global: CurrencyPairGlobalState;
  local: CurrencyPairLocalState;
};

export type CurrencyPairDocument = PHDocument<CurrencyPairPHState>;

export const { setPair, recordRates, setManualRate, removeRate } =
  CurrencyPair.actions;

export type SetPairAction = ReturnType<typeof setPair>;

export type RecordRatesAction = ReturnType<typeof recordRates>;

export type SetManualRateAction = ReturnType<typeof setManualRate>;

export type RemoveRateAction = ReturnType<typeof removeRate>;

export type CurrencyPairPairAction = SetPairAction;

export interface CurrencyPairPairOperations {
  setPairOperation: (
    state: CurrencyPairGlobalState,
    action: SetPairAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const currencyPairPairActions = { setPair };

export type CurrencyPairRatesAction =
  | RecordRatesAction
  | SetManualRateAction
  | RemoveRateAction;

export interface CurrencyPairRatesOperations {
  recordRatesOperation: (
    state: CurrencyPairGlobalState,
    action: RecordRatesAction,
    dispatch?: SignalDispatch,
  ) => void;
  setManualRateOperation: (
    state: CurrencyPairGlobalState,
    action: SetManualRateAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeRateOperation: (
    state: CurrencyPairGlobalState,
    action: RemoveRateAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const currencyPairRatesActions = {
  recordRates,
  setManualRate,
  removeRate,
};

export type CurrencyPairAction =
  | CurrencyPairPairAction
  | CurrencyPairRatesAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<CurrencyPairPHState> = CurrencyPair.utils;

export function isCurrencyPairDocument(
  document: unknown,
): document is CurrencyPairDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsCurrencyPairDocument(
  document: unknown,
): asserts document is CurrencyPairDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isCurrencyPairState(
  state: unknown,
): state is CurrencyPairPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsCurrencyPairState(
  state: unknown,
): asserts state is CurrencyPairPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: CurrencyPairGlobalState =
  CurrencyPair.utils.createState().global;

export const initialLocalState: CurrencyPairLocalState =
  CurrencyPair.utils.createState().local;

export function defaultGlobalState(): CurrencyPairGlobalState {
  return CurrencyPair.utils.createState().global;
}

export function defaultLocalState(): CurrencyPairLocalState {
  return CurrencyPair.utils.createState().local;
}

export function defaultPHState(): CurrencyPairPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<CurrencyPairGlobalState>,
): CurrencyPairGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<CurrencyPairLocalState>,
): CurrencyPairLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as CurrencyPairLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<CurrencyPairGlobalState>,
  localState?: Partial<CurrencyPairLocalState>,
): CurrencyPairPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createCurrencyPairDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<CurrencyPairGlobalState>;
    local?: Partial<CurrencyPairLocalState>;
  }>,
): CurrencyPairDocument {
  return CurrencyPair.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as CurrencyPairDocument;
}

export const CurrencyPairController = PHDocumentController.forDocumentModel<
  CurrencyPairPHState,
  CurrencyPairAction
>(CurrencyPair as unknown as DocumentModelModule<CurrencyPairPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
