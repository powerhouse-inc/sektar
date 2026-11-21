/**
 * Version 1 of the Books Settings document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use BooksSettingsV1 and
 * DocumentOf<typeof BooksSettingsV1> from the model instead.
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
import { BooksSettingsV1, booksSettingsUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const BooksSettings = BooksSettingsV1;

export const reducer = BooksSettings.reducer;

export const actions = BooksSettings.actions;

export const utils = { ...BooksSettings.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Currency": "currency",
  "operation/1/SetBaseCurrency": "SET_BASE_CURRENCY",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. BooksSettings.documentModel.global has the code-first names.
 */
export const documentModel: typeof BooksSettings.documentModel.global = {
  ...BooksSettings.documentModel.global,
  specifications: BooksSettings.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } =
  booksSettingsUpgradeManifest;

export type BooksSettingsGlobalState = GlobalStateOf<typeof BooksSettings>;

export type BooksSettingsLocalState = LocalStateOf<typeof BooksSettings>;

export type BooksSettingsPHState = PHBaseState & {
  global: BooksSettingsGlobalState;
  local: BooksSettingsLocalState;
};

export type BooksSettingsDocument = PHDocument<BooksSettingsPHState>;

export const { setBaseCurrency } = BooksSettings.actions;

export type SetBaseCurrencyAction = ReturnType<typeof setBaseCurrency>;

export type BooksSettingsCurrencyAction = SetBaseCurrencyAction;

export interface BooksSettingsCurrencyOperations {
  setBaseCurrencyOperation: (
    state: BooksSettingsGlobalState,
    action: SetBaseCurrencyAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const booksSettingsCurrencyActions = { setBaseCurrency };

export type BooksSettingsAction = BooksSettingsCurrencyAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<BooksSettingsPHState> =
  BooksSettings.utils;

export function isBooksSettingsDocument(
  document: unknown,
): document is BooksSettingsDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsBooksSettingsDocument(
  document: unknown,
): asserts document is BooksSettingsDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isBooksSettingsState(
  state: unknown,
): state is BooksSettingsPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsBooksSettingsState(
  state: unknown,
): asserts state is BooksSettingsPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: BooksSettingsGlobalState =
  BooksSettings.utils.createState().global;

export const initialLocalState: BooksSettingsLocalState =
  BooksSettings.utils.createState().local;

export function defaultGlobalState(): BooksSettingsGlobalState {
  return BooksSettings.utils.createState().global;
}

export function defaultLocalState(): BooksSettingsLocalState {
  return BooksSettings.utils.createState().local;
}

export function defaultPHState(): BooksSettingsPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<BooksSettingsGlobalState>,
): BooksSettingsGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<BooksSettingsLocalState>,
): BooksSettingsLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as BooksSettingsLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<BooksSettingsGlobalState>,
  localState?: Partial<BooksSettingsLocalState>,
): BooksSettingsPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createBooksSettingsDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<BooksSettingsGlobalState>;
    local?: Partial<BooksSettingsLocalState>;
  }>,
): BooksSettingsDocument {
  return BooksSettings.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as BooksSettingsDocument;
}

export const BooksSettingsController = PHDocumentController.forDocumentModel<
  BooksSettingsPHState,
  BooksSettingsAction
>(BooksSettings as unknown as DocumentModelModule<BooksSettingsPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
