/**
 * Version 1 of the Integration document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use IntegrationV1 and
 * DocumentOf<typeof IntegrationV1> from the model instead.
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
import { IntegrationV1, integrationUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const Integration = IntegrationV1;

export const reducer = Integration.reducer;

export const actions = Integration.actions;

export const utils = { ...Integration.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Setup": "setup",
  "operation/1/Initialize": "INITIALIZE",
  "operation/1/SetAccess": "SET_ACCESS",
  "operation/1/SetConnection": "SET_CONNECTION",
  "operation/1/SetCalendarSource": "SET_CALENDAR_SOURCE",
  "operation/1/SetEmailSource": "SET_EMAIL_SOURCE",
  "operation/1/SetTransactionsSource": "SET_TRANSACTIONS_SOURCE",
  "operation/1/SetGrant": "SET_GRANT",
  "operation/1/ClearGrant": "CLEAR_GRANT",
  "module/1/Live": "live",
  "operation/1/SetLiveEnabled": "SET_LIVE_ENABLED",
  "operation/1/SetLiveInterval": "SET_LIVE_INTERVAL",
  "module/1/Backfill": "backfill",
  "operation/1/SetBackfillEnabled": "SET_BACKFILL_ENABLED",
  "operation/1/AddDateRangeBackfill": "ADD_DATE_RANGE_BACKFILL",
  "operation/1/AttachBackfill": "ATTACH_BACKFILL",
  "operation/1/RemoveBackfill": "REMOVE_BACKFILL",
  "module/1/Reconciler": "reconciler",
  "operation/1/RequestCheck": "REQUEST_CHECK",
  "operation/1/RecordRunner": "RECORD_RUNNER",
  "operation/1/RecordResources": "RECORD_RESOURCES",
  "operation/1/RecordBackfillDocument": "RECORD_BACKFILL_DOCUMENT",
  "operation/1/RecordCheck": "RECORD_CHECK",
  "module/1/Lifecycle": "lifecycle",
  "operation/1/Archive": "ARCHIVE",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. Integration.documentModel.global has the code-first names.
 */
export const documentModel: typeof Integration.documentModel.global = {
  ...Integration.documentModel.global,
  specifications: Integration.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = integrationUpgradeManifest;

export type IntegrationGlobalState = GlobalStateOf<typeof Integration>;

export type IntegrationLocalState = LocalStateOf<typeof Integration>;

export type IntegrationPHState = PHBaseState & {
  global: IntegrationGlobalState;
  local: IntegrationLocalState;
};

export type IntegrationDocument = PHDocument<IntegrationPHState>;

export const {
  initialize,
  setAccess,
  setConnection,
  setCalendarSource,
  setEmailSource,
  setTransactionsSource,
  setGrant,
  clearGrant,
  setLiveEnabled,
  setLiveInterval,
  setBackfillEnabled,
  addDateRangeBackfill,
  attachBackfill,
  removeBackfill,
  requestCheck,
  recordRunner,
  recordResources,
  recordBackfillDocument,
  recordCheck,
  archive,
} = Integration.actions;

export type InitializeAction = ReturnType<typeof initialize>;

export type SetAccessAction = ReturnType<typeof setAccess>;

export type SetConnectionAction = ReturnType<typeof setConnection>;

export type SetCalendarSourceAction = ReturnType<typeof setCalendarSource>;

export type SetEmailSourceAction = ReturnType<typeof setEmailSource>;

export type SetTransactionsSourceAction = ReturnType<
  typeof setTransactionsSource
>;

export type SetGrantAction = ReturnType<typeof setGrant>;

export type ClearGrantAction = ReturnType<typeof clearGrant>;

export type SetLiveEnabledAction = ReturnType<typeof setLiveEnabled>;

export type SetLiveIntervalAction = ReturnType<typeof setLiveInterval>;

export type SetBackfillEnabledAction = ReturnType<typeof setBackfillEnabled>;

export type AddDateRangeBackfillAction = ReturnType<
  typeof addDateRangeBackfill
>;

export type AttachBackfillAction = ReturnType<typeof attachBackfill>;

export type RemoveBackfillAction = ReturnType<typeof removeBackfill>;

export type RequestCheckAction = ReturnType<typeof requestCheck>;

export type RecordRunnerAction = ReturnType<typeof recordRunner>;

export type RecordResourcesAction = ReturnType<typeof recordResources>;

export type RecordBackfillDocumentAction = ReturnType<
  typeof recordBackfillDocument
>;

export type RecordCheckAction = ReturnType<typeof recordCheck>;

export type ArchiveAction = ReturnType<typeof archive>;

export type IntegrationSetupAction =
  | InitializeAction
  | SetAccessAction
  | SetConnectionAction
  | SetCalendarSourceAction
  | SetEmailSourceAction
  | SetTransactionsSourceAction
  | SetGrantAction
  | ClearGrantAction;

export interface IntegrationSetupOperations {
  initializeOperation: (
    state: IntegrationGlobalState,
    action: InitializeAction,
    dispatch?: SignalDispatch,
  ) => void;
  setAccessOperation: (
    state: IntegrationGlobalState,
    action: SetAccessAction,
    dispatch?: SignalDispatch,
  ) => void;
  setConnectionOperation: (
    state: IntegrationGlobalState,
    action: SetConnectionAction,
    dispatch?: SignalDispatch,
  ) => void;
  setCalendarSourceOperation: (
    state: IntegrationGlobalState,
    action: SetCalendarSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  setEmailSourceOperation: (
    state: IntegrationGlobalState,
    action: SetEmailSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  setTransactionsSourceOperation: (
    state: IntegrationGlobalState,
    action: SetTransactionsSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  setGrantOperation: (
    state: IntegrationGlobalState,
    action: SetGrantAction,
    dispatch?: SignalDispatch,
  ) => void;
  clearGrantOperation: (
    state: IntegrationGlobalState,
    action: ClearGrantAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const integrationSetupActions = {
  initialize,
  setAccess,
  setConnection,
  setCalendarSource,
  setEmailSource,
  setTransactionsSource,
  setGrant,
  clearGrant,
};

export type IntegrationLiveAction =
  | SetLiveEnabledAction
  | SetLiveIntervalAction;

export interface IntegrationLiveOperations {
  setLiveEnabledOperation: (
    state: IntegrationGlobalState,
    action: SetLiveEnabledAction,
    dispatch?: SignalDispatch,
  ) => void;
  setLiveIntervalOperation: (
    state: IntegrationGlobalState,
    action: SetLiveIntervalAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const integrationLiveActions = { setLiveEnabled, setLiveInterval };

export type IntegrationBackfillAction =
  | SetBackfillEnabledAction
  | AddDateRangeBackfillAction
  | AttachBackfillAction
  | RemoveBackfillAction;

export interface IntegrationBackfillOperations {
  setBackfillEnabledOperation: (
    state: IntegrationGlobalState,
    action: SetBackfillEnabledAction,
    dispatch?: SignalDispatch,
  ) => void;
  addDateRangeBackfillOperation: (
    state: IntegrationGlobalState,
    action: AddDateRangeBackfillAction,
    dispatch?: SignalDispatch,
  ) => void;
  attachBackfillOperation: (
    state: IntegrationGlobalState,
    action: AttachBackfillAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeBackfillOperation: (
    state: IntegrationGlobalState,
    action: RemoveBackfillAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const integrationBackfillActions = {
  setBackfillEnabled,
  addDateRangeBackfill,
  attachBackfill,
  removeBackfill,
};

export type IntegrationReconcilerAction =
  | RequestCheckAction
  | RecordRunnerAction
  | RecordResourcesAction
  | RecordBackfillDocumentAction
  | RecordCheckAction;

export interface IntegrationReconcilerOperations {
  requestCheckOperation: (
    state: IntegrationGlobalState,
    action: RequestCheckAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordRunnerOperation: (
    state: IntegrationGlobalState,
    action: RecordRunnerAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordResourcesOperation: (
    state: IntegrationGlobalState,
    action: RecordResourcesAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordBackfillDocumentOperation: (
    state: IntegrationGlobalState,
    action: RecordBackfillDocumentAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordCheckOperation: (
    state: IntegrationGlobalState,
    action: RecordCheckAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const integrationReconcilerActions = {
  requestCheck,
  recordRunner,
  recordResources,
  recordBackfillDocument,
  recordCheck,
};

export type IntegrationLifecycleAction = ArchiveAction;

export interface IntegrationLifecycleOperations {
  archiveOperation: (
    state: IntegrationGlobalState,
    action: ArchiveAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const integrationLifecycleActions = { archive };

export type IntegrationAction =
  | IntegrationSetupAction
  | IntegrationLiveAction
  | IntegrationBackfillAction
  | IntegrationReconcilerAction
  | IntegrationLifecycleAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<IntegrationPHState> = Integration.utils;

export function isIntegrationDocument(
  document: unknown,
): document is IntegrationDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsIntegrationDocument(
  document: unknown,
): asserts document is IntegrationDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isIntegrationState(
  state: unknown,
): state is IntegrationPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsIntegrationState(
  state: unknown,
): asserts state is IntegrationPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: IntegrationGlobalState =
  Integration.utils.createState().global;

export const initialLocalState: IntegrationLocalState =
  Integration.utils.createState().local;

export function defaultGlobalState(): IntegrationGlobalState {
  return Integration.utils.createState().global;
}

export function defaultLocalState(): IntegrationLocalState {
  return Integration.utils.createState().local;
}

export function defaultPHState(): IntegrationPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<IntegrationGlobalState>,
): IntegrationGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<IntegrationLocalState>,
): IntegrationLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as IntegrationLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<IntegrationGlobalState>,
  localState?: Partial<IntegrationLocalState>,
): IntegrationPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createIntegrationDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<IntegrationGlobalState>;
    local?: Partial<IntegrationLocalState>;
  }>,
): IntegrationDocument {
  return Integration.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as IntegrationDocument;
}

export const IntegrationController = PHDocumentController.forDocumentModel<
  IntegrationPHState,
  IntegrationAction
>(Integration as unknown as DocumentModelModule<IntegrationPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
