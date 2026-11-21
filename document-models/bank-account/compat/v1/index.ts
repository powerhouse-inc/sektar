/**
 * Version 1 of the Bank Account document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use BankAccountV1 and
 * DocumentOf<typeof BankAccountV1> from the model instead.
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
import { BankAccountV1, bankAccountUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const BankAccount = BankAccountV1;

export const reducer = BankAccount.reducer;

export const actions = BankAccount.actions;

export const utils = { ...BankAccount.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Account": "account",
  "operation/1/SetAccountDetails": "SET_ACCOUNT_DETAILS",
  "operation/1/CorrectCurrency": "CORRECT_CURRENCY",
  "operation/1/RecordBankBalance": "RECORD_BANK_BALANCE",
  "module/1/Feed": "feed",
  "operation/1/ImportTransactions": "IMPORT_TRANSACTIONS",
  "operation/1/CategorizeTransaction": "CATEGORIZE_TRANSACTION",
  "operation/1/MatchTransaction": "MATCH_TRANSACTION",
  "operation/1/UnmatchTransaction": "UNMATCH_TRANSACTION",
  "operation/1/ExcludeTransaction": "EXCLUDE_TRANSACTION",
  "operation/1/RemovePendingTransactions": "REMOVE_PENDING_TRANSACTIONS",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. BankAccount.documentModel.global has the code-first names.
 */
export const documentModel: typeof BankAccount.documentModel.global = {
  ...BankAccount.documentModel.global,
  specifications: BankAccount.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = bankAccountUpgradeManifest;

export type BankAccountGlobalState = GlobalStateOf<typeof BankAccount>;

export type BankAccountLocalState = LocalStateOf<typeof BankAccount>;

export type BankAccountPHState = PHBaseState & {
  global: BankAccountGlobalState;
  local: BankAccountLocalState;
};

export type BankAccountDocument = PHDocument<BankAccountPHState>;

export const {
  setAccountDetails,
  correctCurrency,
  recordBankBalance,
  importTransactions,
  categorizeTransaction,
  matchTransaction,
  unmatchTransaction,
  excludeTransaction,
  removePendingTransactions,
} = BankAccount.actions;

export type SetAccountDetailsAction = ReturnType<typeof setAccountDetails>;

export type CorrectCurrencyAction = ReturnType<typeof correctCurrency>;

export type RecordBankBalanceAction = ReturnType<typeof recordBankBalance>;

export type ImportTransactionsAction = ReturnType<typeof importTransactions>;

export type CategorizeTransactionAction = ReturnType<
  typeof categorizeTransaction
>;

export type MatchTransactionAction = ReturnType<typeof matchTransaction>;

export type UnmatchTransactionAction = ReturnType<typeof unmatchTransaction>;

export type ExcludeTransactionAction = ReturnType<typeof excludeTransaction>;

export type RemovePendingTransactionsAction = ReturnType<
  typeof removePendingTransactions
>;

export type BankAccountAccountAction =
  | SetAccountDetailsAction
  | CorrectCurrencyAction
  | RecordBankBalanceAction;

export interface BankAccountAccountOperations {
  setAccountDetailsOperation: (
    state: BankAccountGlobalState,
    action: SetAccountDetailsAction,
    dispatch?: SignalDispatch,
  ) => void;
  correctCurrencyOperation: (
    state: BankAccountGlobalState,
    action: CorrectCurrencyAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordBankBalanceOperation: (
    state: BankAccountGlobalState,
    action: RecordBankBalanceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const bankAccountAccountActions = {
  setAccountDetails,
  correctCurrency,
  recordBankBalance,
};

export type BankAccountFeedAction =
  | ImportTransactionsAction
  | CategorizeTransactionAction
  | MatchTransactionAction
  | UnmatchTransactionAction
  | ExcludeTransactionAction
  | RemovePendingTransactionsAction;

export interface BankAccountFeedOperations {
  importTransactionsOperation: (
    state: BankAccountGlobalState,
    action: ImportTransactionsAction,
    dispatch?: SignalDispatch,
  ) => void;
  categorizeTransactionOperation: (
    state: BankAccountGlobalState,
    action: CategorizeTransactionAction,
    dispatch?: SignalDispatch,
  ) => void;
  matchTransactionOperation: (
    state: BankAccountGlobalState,
    action: MatchTransactionAction,
    dispatch?: SignalDispatch,
  ) => void;
  unmatchTransactionOperation: (
    state: BankAccountGlobalState,
    action: UnmatchTransactionAction,
    dispatch?: SignalDispatch,
  ) => void;
  excludeTransactionOperation: (
    state: BankAccountGlobalState,
    action: ExcludeTransactionAction,
    dispatch?: SignalDispatch,
  ) => void;
  removePendingTransactionsOperation: (
    state: BankAccountGlobalState,
    action: RemovePendingTransactionsAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const bankAccountFeedActions = {
  importTransactions,
  categorizeTransaction,
  matchTransaction,
  unmatchTransaction,
  excludeTransaction,
  removePendingTransactions,
};

export type BankAccountAction =
  | BankAccountAccountAction
  | BankAccountFeedAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<BankAccountPHState> = BankAccount.utils;

export function isBankAccountDocument(
  document: unknown,
): document is BankAccountDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsBankAccountDocument(
  document: unknown,
): asserts document is BankAccountDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isBankAccountState(
  state: unknown,
): state is BankAccountPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsBankAccountState(
  state: unknown,
): asserts state is BankAccountPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: BankAccountGlobalState =
  BankAccount.utils.createState().global;

export const initialLocalState: BankAccountLocalState =
  BankAccount.utils.createState().local;

export function defaultGlobalState(): BankAccountGlobalState {
  return BankAccount.utils.createState().global;
}

export function defaultLocalState(): BankAccountLocalState {
  return BankAccount.utils.createState().local;
}

export function defaultPHState(): BankAccountPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<BankAccountGlobalState>,
): BankAccountGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<BankAccountLocalState>,
): BankAccountLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as BankAccountLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<BankAccountGlobalState>,
  localState?: Partial<BankAccountLocalState>,
): BankAccountPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createBankAccountDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<BankAccountGlobalState>;
    local?: Partial<BankAccountLocalState>;
  }>,
): BankAccountDocument {
  return BankAccount.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as BankAccountDocument;
}

export const BankAccountController = PHDocumentController.forDocumentModel<
  BankAccountPHState,
  BankAccountAction
>(BankAccount as unknown as DocumentModelModule<BankAccountPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
