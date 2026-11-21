/**
 * Version 1 of the Folder Sync document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use FolderSyncV1 and
 * DocumentOf<typeof FolderSyncV1> from the model instead.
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
import { FolderSyncV1, folderSyncUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const FolderSync = FolderSyncV1;

export const reducer = FolderSync.reducer;

export const actions = FolderSync.actions;

export const utils = { ...FolderSync.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Mapping": "mapping",
  "operation/1/SetTarget": "SET_TARGET",
  "operation/1/SetLocalPath": "SET_LOCAL_PATH",
  "operation/1/SetOptions": "SET_OPTIONS",
  "operation/1/SetEnabled": "SET_ENABLED",
  "module/1/Sync": "sync",
  "operation/1/RequestSync": "REQUEST_SYNC",
  "operation/1/RequestPull": "REQUEST_PULL",
  "module/1/Runner": "runner",
  "operation/1/StartRun": "START_RUN",
  "operation/1/FinishRun": "FINISH_RUN",
  "operation/1/SetIssues": "SET_ISSUES",
  "operation/1/ResolveIssue": "RESOLVE_ISSUE",
  "operation/1/CompletePull": "COMPLETE_PULL",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. FolderSync.documentModel.global has the code-first names.
 */
export const documentModel: typeof FolderSync.documentModel.global = {
  ...FolderSync.documentModel.global,
  specifications: FolderSync.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = folderSyncUpgradeManifest;

export type FolderSyncGlobalState = GlobalStateOf<typeof FolderSync>;

export type FolderSyncLocalState = LocalStateOf<typeof FolderSync>;

export type FolderSyncPHState = PHBaseState & {
  global: FolderSyncGlobalState;
  local: FolderSyncLocalState;
};

export type FolderSyncDocument = PHDocument<FolderSyncPHState>;

export const {
  setTarget,
  setLocalPath,
  setOptions,
  setEnabled,
  requestSync,
  requestPull,
  startRun,
  finishRun,
  setIssues,
  resolveIssue,
  completePull,
} = FolderSync.actions;

export type SetTargetAction = ReturnType<typeof setTarget>;

export type SetLocalPathAction = ReturnType<typeof setLocalPath>;

export type SetOptionsAction = ReturnType<typeof setOptions>;

export type SetEnabledAction = ReturnType<typeof setEnabled>;

export type RequestSyncAction = ReturnType<typeof requestSync>;

export type RequestPullAction = ReturnType<typeof requestPull>;

export type StartRunAction = ReturnType<typeof startRun>;

export type FinishRunAction = ReturnType<typeof finishRun>;

export type SetIssuesAction = ReturnType<typeof setIssues>;

export type ResolveIssueAction = ReturnType<typeof resolveIssue>;

export type CompletePullAction = ReturnType<typeof completePull>;

export type FolderSyncMappingAction =
  | SetTargetAction
  | SetLocalPathAction
  | SetOptionsAction
  | SetEnabledAction;

export interface FolderSyncMappingOperations {
  setTargetOperation: (
    state: FolderSyncGlobalState,
    action: SetTargetAction,
    dispatch?: SignalDispatch,
  ) => void;
  setLocalPathOperation: (
    state: FolderSyncGlobalState,
    action: SetLocalPathAction,
    dispatch?: SignalDispatch,
  ) => void;
  setOptionsOperation: (
    state: FolderSyncGlobalState,
    action: SetOptionsAction,
    dispatch?: SignalDispatch,
  ) => void;
  setEnabledOperation: (
    state: FolderSyncGlobalState,
    action: SetEnabledAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const folderSyncMappingActions = {
  setTarget,
  setLocalPath,
  setOptions,
  setEnabled,
};

export type FolderSyncSyncAction = RequestSyncAction | RequestPullAction;

export interface FolderSyncSyncOperations {
  requestSyncOperation: (
    state: FolderSyncGlobalState,
    action: RequestSyncAction,
    dispatch?: SignalDispatch,
  ) => void;
  requestPullOperation: (
    state: FolderSyncGlobalState,
    action: RequestPullAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const folderSyncSyncActions = { requestSync, requestPull };

export type FolderSyncRunnerAction =
  | StartRunAction
  | FinishRunAction
  | SetIssuesAction
  | ResolveIssueAction
  | CompletePullAction;

export interface FolderSyncRunnerOperations {
  startRunOperation: (
    state: FolderSyncGlobalState,
    action: StartRunAction,
    dispatch?: SignalDispatch,
  ) => void;
  finishRunOperation: (
    state: FolderSyncGlobalState,
    action: FinishRunAction,
    dispatch?: SignalDispatch,
  ) => void;
  setIssuesOperation: (
    state: FolderSyncGlobalState,
    action: SetIssuesAction,
    dispatch?: SignalDispatch,
  ) => void;
  resolveIssueOperation: (
    state: FolderSyncGlobalState,
    action: ResolveIssueAction,
    dispatch?: SignalDispatch,
  ) => void;
  completePullOperation: (
    state: FolderSyncGlobalState,
    action: CompletePullAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const folderSyncRunnerActions = {
  startRun,
  finishRun,
  setIssues,
  resolveIssue,
  completePull,
};

export type FolderSyncAction =
  | FolderSyncMappingAction
  | FolderSyncSyncAction
  | FolderSyncRunnerAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<FolderSyncPHState> = FolderSync.utils;

export function isFolderSyncDocument(
  document: unknown,
): document is FolderSyncDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsFolderSyncDocument(
  document: unknown,
): asserts document is FolderSyncDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isFolderSyncState(state: unknown): state is FolderSyncPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsFolderSyncState(
  state: unknown,
): asserts state is FolderSyncPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: FolderSyncGlobalState =
  FolderSync.utils.createState().global;

export const initialLocalState: FolderSyncLocalState =
  FolderSync.utils.createState().local;

export function defaultGlobalState(): FolderSyncGlobalState {
  return FolderSync.utils.createState().global;
}

export function defaultLocalState(): FolderSyncLocalState {
  return FolderSync.utils.createState().local;
}

export function defaultPHState(): FolderSyncPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<FolderSyncGlobalState>,
): FolderSyncGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<FolderSyncLocalState>,
): FolderSyncLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as FolderSyncLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<FolderSyncGlobalState>,
  localState?: Partial<FolderSyncLocalState>,
): FolderSyncPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createFolderSyncDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<FolderSyncGlobalState>;
    local?: Partial<FolderSyncLocalState>;
  }>,
): FolderSyncDocument {
  return FolderSync.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as FolderSyncDocument;
}

export const FolderSyncController = PHDocumentController.forDocumentModel<
  FolderSyncPHState,
  FolderSyncAction
>(FolderSync as unknown as DocumentModelModule<FolderSyncPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
