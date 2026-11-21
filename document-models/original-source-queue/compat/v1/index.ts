/**
 * Version 1 of the OriginalSourceQueue document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use OriginalSourceQueueV1 and
 * DocumentOf<typeof OriginalSourceQueueV1> from the model instead.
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
import {
  OriginalSourceQueueV1,
  originalSourceQueueUpgradeManifest,
} from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const OriginalSourceQueue = OriginalSourceQueueV1;

export const reducer = OriginalSourceQueue.reducer;

export const actions = OriginalSourceQueue.actions;

export const utils = { ...OriginalSourceQueue.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Definition": "definition",
  "operation/1/CreateDateTimeCursor": "CREATE_DATE_TIME_CURSOR",
  "operation/1/CreateNumberCursor": "CREATE_NUMBER_CURSOR",
  "operation/1/CreateCollectionCursor": "CREATE_COLLECTION_CURSOR",
  "operation/1/ReorderCursors": "REORDER_CURSORS",
  "operation/1/SetCursorName": "SET_CURSOR_NAME",
  "operation/1/CreateCollection": "CREATE_COLLECTION",
  "module/1/Lifecycle": "lifecycle",
  "operation/1/Start": "START",
  "operation/1/Pause": "PAUSE",
  "operation/1/Unpause": "UNPAUSE",
  "operation/1/Reset": "RESET",
  "operation/1/Terminate": "TERMINATE",
  "module/1/Advance": "advance",
  "operation/1/Proceed": "PROCEED",
  "operation/1/ProceedWithError": "PROCEED_WITH_ERROR",
  "module/1/Collections": "collections",
  "operation/1/AddCollectionValue": "ADD_COLLECTION_VALUE",
  "operation/1/ClearCollection": "CLEAR_COLLECTION",
  "module/1/Errors": "errors",
  "operation/1/ReportError": "REPORT_ERROR",
  "module/1/Memory": "memory",
  "operation/1/UpdateMemory": "UPDATE_MEMORY",
  "module/1/Meta": "meta",
  "operation/1/SetDescription": "SET_DESCRIPTION",
  "operation/1/SetCursorDescription": "SET_CURSOR_DESCRIPTION",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. OriginalSourceQueue.documentModel.global has the code-first names.
 */
export const documentModel: typeof OriginalSourceQueue.documentModel.global = {
  ...OriginalSourceQueue.documentModel.global,
  specifications: OriginalSourceQueue.documentModel.global.specifications.map(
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
  originalSourceQueueUpgradeManifest;

export type OriginalSourceQueueGlobalState = GlobalStateOf<
  typeof OriginalSourceQueue
>;

export type OriginalSourceQueueLocalState = LocalStateOf<
  typeof OriginalSourceQueue
>;

export type OriginalSourceQueuePHState = PHBaseState & {
  global: OriginalSourceQueueGlobalState;
  local: OriginalSourceQueueLocalState;
};

export type OriginalSourceQueueDocument =
  PHDocument<OriginalSourceQueuePHState>;

export const {
  createDateTimeCursor,
  createNumberCursor,
  createCollectionCursor,
  reorderCursors,
  setCursorName,
  createCollection,
  start,
  pause,
  unpause,
  reset,
  terminate,
  proceed,
  proceedWithError,
  addCollectionValue,
  clearCollection,
  reportError,
  updateMemory,
  setDescription,
  setCursorDescription,
} = OriginalSourceQueue.actions;

export type CreateDateTimeCursorAction = ReturnType<
  typeof createDateTimeCursor
>;

export type CreateNumberCursorAction = ReturnType<typeof createNumberCursor>;

export type CreateCollectionCursorAction = ReturnType<
  typeof createCollectionCursor
>;

export type ReorderCursorsAction = ReturnType<typeof reorderCursors>;

export type SetCursorNameAction = ReturnType<typeof setCursorName>;

export type CreateCollectionAction = ReturnType<typeof createCollection>;

export type StartAction = ReturnType<typeof start>;

export type PauseAction = ReturnType<typeof pause>;

export type UnpauseAction = ReturnType<typeof unpause>;

export type ResetAction = ReturnType<typeof reset>;

export type TerminateAction = ReturnType<typeof terminate>;

export type ProceedAction = ReturnType<typeof proceed>;

export type ProceedWithErrorAction = ReturnType<typeof proceedWithError>;

export type AddCollectionValueAction = ReturnType<typeof addCollectionValue>;

export type ClearCollectionAction = ReturnType<typeof clearCollection>;

export type ReportErrorAction = ReturnType<typeof reportError>;

export type UpdateMemoryAction = ReturnType<typeof updateMemory>;

export type SetDescriptionAction = ReturnType<typeof setDescription>;

export type SetCursorDescriptionAction = ReturnType<
  typeof setCursorDescription
>;

export type OriginalSourceQueueDefinitionAction =
  | CreateDateTimeCursorAction
  | CreateNumberCursorAction
  | CreateCollectionCursorAction
  | ReorderCursorsAction
  | SetCursorNameAction
  | CreateCollectionAction;

export interface OriginalSourceQueueDefinitionOperations {
  createDateTimeCursorOperation: (
    state: OriginalSourceQueueGlobalState,
    action: CreateDateTimeCursorAction,
    dispatch?: SignalDispatch,
  ) => void;
  createNumberCursorOperation: (
    state: OriginalSourceQueueGlobalState,
    action: CreateNumberCursorAction,
    dispatch?: SignalDispatch,
  ) => void;
  createCollectionCursorOperation: (
    state: OriginalSourceQueueGlobalState,
    action: CreateCollectionCursorAction,
    dispatch?: SignalDispatch,
  ) => void;
  reorderCursorsOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ReorderCursorsAction,
    dispatch?: SignalDispatch,
  ) => void;
  setCursorNameOperation: (
    state: OriginalSourceQueueGlobalState,
    action: SetCursorNameAction,
    dispatch?: SignalDispatch,
  ) => void;
  createCollectionOperation: (
    state: OriginalSourceQueueGlobalState,
    action: CreateCollectionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueDefinitionActions = {
  createDateTimeCursor,
  createNumberCursor,
  createCollectionCursor,
  reorderCursors,
  setCursorName,
  createCollection,
};

export type OriginalSourceQueueLifecycleAction =
  | StartAction
  | PauseAction
  | UnpauseAction
  | ResetAction
  | TerminateAction;

export interface OriginalSourceQueueLifecycleOperations {
  startOperation: (
    state: OriginalSourceQueueGlobalState,
    action: StartAction,
    dispatch?: SignalDispatch,
  ) => void;
  pauseOperation: (
    state: OriginalSourceQueueGlobalState,
    action: PauseAction,
    dispatch?: SignalDispatch,
  ) => void;
  unpauseOperation: (
    state: OriginalSourceQueueGlobalState,
    action: UnpauseAction,
    dispatch?: SignalDispatch,
  ) => void;
  resetOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ResetAction,
    dispatch?: SignalDispatch,
  ) => void;
  terminateOperation: (
    state: OriginalSourceQueueGlobalState,
    action: TerminateAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueLifecycleActions = {
  start,
  pause,
  unpause,
  reset,
  terminate,
};

export type OriginalSourceQueueAdvanceAction =
  | ProceedAction
  | ProceedWithErrorAction;

export interface OriginalSourceQueueAdvanceOperations {
  proceedOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ProceedAction,
    dispatch?: SignalDispatch,
  ) => void;
  proceedWithErrorOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ProceedWithErrorAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueAdvanceActions = { proceed, proceedWithError };

export type OriginalSourceQueueCollectionsAction =
  | AddCollectionValueAction
  | ClearCollectionAction;

export interface OriginalSourceQueueCollectionsOperations {
  addCollectionValueOperation: (
    state: OriginalSourceQueueGlobalState,
    action: AddCollectionValueAction,
    dispatch?: SignalDispatch,
  ) => void;
  clearCollectionOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ClearCollectionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueCollectionsActions = {
  addCollectionValue,
  clearCollection,
};

export type OriginalSourceQueueErrorsAction = ReportErrorAction;

export interface OriginalSourceQueueErrorsOperations {
  reportErrorOperation: (
    state: OriginalSourceQueueGlobalState,
    action: ReportErrorAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueErrorsActions = { reportError };

export type OriginalSourceQueueMemoryAction = UpdateMemoryAction;

export interface OriginalSourceQueueMemoryOperations {
  updateMemoryOperation: (
    state: OriginalSourceQueueGlobalState,
    action: UpdateMemoryAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueMemoryActions = { updateMemory };

export type OriginalSourceQueueMetaAction =
  | SetDescriptionAction
  | SetCursorDescriptionAction;

export interface OriginalSourceQueueMetaOperations {
  setDescriptionOperation: (
    state: OriginalSourceQueueGlobalState,
    action: SetDescriptionAction,
    dispatch?: SignalDispatch,
  ) => void;
  setCursorDescriptionOperation: (
    state: OriginalSourceQueueGlobalState,
    action: SetCursorDescriptionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceQueueMetaActions = {
  setDescription,
  setCursorDescription,
};

export type OriginalSourceQueueAction =
  | OriginalSourceQueueDefinitionAction
  | OriginalSourceQueueLifecycleAction
  | OriginalSourceQueueAdvanceAction
  | OriginalSourceQueueCollectionsAction
  | OriginalSourceQueueErrorsAction
  | OriginalSourceQueueMemoryAction
  | OriginalSourceQueueMetaAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<OriginalSourceQueuePHState> =
  OriginalSourceQueue.utils;

export function isOriginalSourceQueueDocument(
  document: unknown,
): document is OriginalSourceQueueDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsOriginalSourceQueueDocument(
  document: unknown,
): asserts document is OriginalSourceQueueDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isOriginalSourceQueueState(
  state: unknown,
): state is OriginalSourceQueuePHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsOriginalSourceQueueState(
  state: unknown,
): asserts state is OriginalSourceQueuePHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: OriginalSourceQueueGlobalState =
  OriginalSourceQueue.utils.createState().global;

export const initialLocalState: OriginalSourceQueueLocalState =
  OriginalSourceQueue.utils.createState().local;

export function defaultGlobalState(): OriginalSourceQueueGlobalState {
  return OriginalSourceQueue.utils.createState().global;
}

export function defaultLocalState(): OriginalSourceQueueLocalState {
  return OriginalSourceQueue.utils.createState().local;
}

export function defaultPHState(): OriginalSourceQueuePHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<OriginalSourceQueueGlobalState>,
): OriginalSourceQueueGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<OriginalSourceQueueLocalState>,
): OriginalSourceQueueLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as OriginalSourceQueueLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<OriginalSourceQueueGlobalState>,
  localState?: Partial<OriginalSourceQueueLocalState>,
): OriginalSourceQueuePHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createOriginalSourceQueueDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<OriginalSourceQueueGlobalState>;
    local?: Partial<OriginalSourceQueueLocalState>;
  }>,
): OriginalSourceQueueDocument {
  return OriginalSourceQueue.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as OriginalSourceQueueDocument;
}

export const OriginalSourceQueueController =
  PHDocumentController.forDocumentModel<
    OriginalSourceQueuePHState,
    OriginalSourceQueueAction
  >(
    OriginalSourceQueue as unknown as DocumentModelModule<OriginalSourceQueuePHState>,
  );

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
