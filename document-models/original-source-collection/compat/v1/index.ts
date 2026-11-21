/**
 * Version 1 of the OriginalSourceCollection document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use OriginalSourceCollectionV1 and
 * DocumentOf<typeof OriginalSourceCollectionV1> from the model instead.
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
  OriginalSourceCollectionV1,
  originalSourceCollectionUpgradeManifest,
} from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const OriginalSourceCollection = OriginalSourceCollectionV1;

export const reducer = OriginalSourceCollection.reducer;

export const actions = OriginalSourceCollection.actions;

export const utils = { ...OriginalSourceCollection.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Collection": "collection",
  "operation/1/SetTitle": "SET_TITLE",
  "operation/1/SetDescription": "SET_DESCRIPTION",
  "operation/1/SetProvenance": "SET_PROVENANCE",
  "operation/1/DiscardCollection": "DISCARD_COLLECTION",
  "operation/1/RestoreCollection": "RESTORE_COLLECTION",
  "module/1/Capture": "capture",
  "operation/1/CaptureSource": "CAPTURE_SOURCE",
  "operation/1/AttachToSource": "ATTACH_TO_SOURCE",
  "operation/1/DetachFromSource": "DETACH_FROM_SOURCE",
  "operation/1/AddSourceReference": "ADD_SOURCE_REFERENCE",
  "module/1/Identity": "identity",
  "operation/1/AddAlias": "ADD_ALIAS",
  "operation/1/RemoveAlias": "REMOVE_ALIAS",
  "operation/1/MergeSources": "MERGE_SOURCES",
  "operation/1/SplitSource": "SPLIT_SOURCE",
  "module/1/Classify": "classify",
  "operation/1/SetSourceTitle": "SET_SOURCE_TITLE",
  "operation/1/TagSource": "TAG_SOURCE",
  "operation/1/UntagSource": "UNTAG_SOURCE",
  "operation/1/SetSourceStatus": "SET_SOURCE_STATUS",
  "operation/1/DiscardSource": "DISCARD_SOURCE",
  "module/1/Tasks": "tasks",
  "operation/1/CreateTask": "CREATE_TASK",
  "operation/1/SetTaskStatus": "SET_TASK_STATUS",
  "operation/1/AssignTask": "ASSIGN_TASK",
  "operation/1/SetTaskDescription": "SET_TASK_DESCRIPTION",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. OriginalSourceCollection.documentModel.global has the code-first names.
 */
export const documentModel: typeof OriginalSourceCollection.documentModel.global =
  {
    ...OriginalSourceCollection.documentModel.global,
    specifications:
      OriginalSourceCollection.documentModel.global.specifications.map(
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
  originalSourceCollectionUpgradeManifest;

export type OriginalSourceCollectionGlobalState = GlobalStateOf<
  typeof OriginalSourceCollection
>;

export type OriginalSourceCollectionLocalState = LocalStateOf<
  typeof OriginalSourceCollection
>;

export type OriginalSourceCollectionPHState = PHBaseState & {
  global: OriginalSourceCollectionGlobalState;
  local: OriginalSourceCollectionLocalState;
};

export type OriginalSourceCollectionDocument =
  PHDocument<OriginalSourceCollectionPHState>;

export const {
  setTitle,
  setDescription,
  setProvenance,
  discardCollection,
  restoreCollection,
  captureSource,
  attachToSource,
  detachFromSource,
  addSourceReference,
  addAlias,
  removeAlias,
  mergeSources,
  splitSource,
  setSourceTitle,
  tagSource,
  untagSource,
  setSourceStatus,
  discardSource,
  createTask,
  setTaskStatus,
  assignTask,
  setTaskDescription,
} = OriginalSourceCollection.actions;

export type SetTitleAction = ReturnType<typeof setTitle>;

export type SetDescriptionAction = ReturnType<typeof setDescription>;

export type SetProvenanceAction = ReturnType<typeof setProvenance>;

export type DiscardCollectionAction = ReturnType<typeof discardCollection>;

export type RestoreCollectionAction = ReturnType<typeof restoreCollection>;

export type CaptureSourceAction = ReturnType<typeof captureSource>;

export type AttachToSourceAction = ReturnType<typeof attachToSource>;

export type DetachFromSourceAction = ReturnType<typeof detachFromSource>;

export type AddSourceReferenceAction = ReturnType<typeof addSourceReference>;

export type AddAliasAction = ReturnType<typeof addAlias>;

export type RemoveAliasAction = ReturnType<typeof removeAlias>;

export type MergeSourcesAction = ReturnType<typeof mergeSources>;

export type SplitSourceAction = ReturnType<typeof splitSource>;

export type SetSourceTitleAction = ReturnType<typeof setSourceTitle>;

export type TagSourceAction = ReturnType<typeof tagSource>;

export type UntagSourceAction = ReturnType<typeof untagSource>;

export type SetSourceStatusAction = ReturnType<typeof setSourceStatus>;

export type DiscardSourceAction = ReturnType<typeof discardSource>;

export type CreateTaskAction = ReturnType<typeof createTask>;

export type SetTaskStatusAction = ReturnType<typeof setTaskStatus>;

export type AssignTaskAction = ReturnType<typeof assignTask>;

export type SetTaskDescriptionAction = ReturnType<typeof setTaskDescription>;

export type OriginalSourceCollectionCollectionAction =
  | SetTitleAction
  | SetDescriptionAction
  | SetProvenanceAction
  | DiscardCollectionAction
  | RestoreCollectionAction;

export interface OriginalSourceCollectionCollectionOperations {
  setTitleOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetTitleAction,
    dispatch?: SignalDispatch,
  ) => void;
  setDescriptionOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetDescriptionAction,
    dispatch?: SignalDispatch,
  ) => void;
  setProvenanceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetProvenanceAction,
    dispatch?: SignalDispatch,
  ) => void;
  discardCollectionOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: DiscardCollectionAction,
    dispatch?: SignalDispatch,
  ) => void;
  restoreCollectionOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: RestoreCollectionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceCollectionCollectionActions = {
  setTitle,
  setDescription,
  setProvenance,
  discardCollection,
  restoreCollection,
};

export type OriginalSourceCollectionCaptureAction =
  | CaptureSourceAction
  | AttachToSourceAction
  | DetachFromSourceAction
  | AddSourceReferenceAction;

export interface OriginalSourceCollectionCaptureOperations {
  captureSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: CaptureSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  attachToSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: AttachToSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  detachFromSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: DetachFromSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  addSourceReferenceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: AddSourceReferenceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceCollectionCaptureActions = {
  captureSource,
  attachToSource,
  detachFromSource,
  addSourceReference,
};

export type OriginalSourceCollectionIdentityAction =
  | AddAliasAction
  | RemoveAliasAction
  | MergeSourcesAction
  | SplitSourceAction;

export interface OriginalSourceCollectionIdentityOperations {
  addAliasOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: AddAliasAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeAliasOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: RemoveAliasAction,
    dispatch?: SignalDispatch,
  ) => void;
  mergeSourcesOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: MergeSourcesAction,
    dispatch?: SignalDispatch,
  ) => void;
  splitSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SplitSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceCollectionIdentityActions = {
  addAlias,
  removeAlias,
  mergeSources,
  splitSource,
};

export type OriginalSourceCollectionClassifyAction =
  | SetSourceTitleAction
  | TagSourceAction
  | UntagSourceAction
  | SetSourceStatusAction
  | DiscardSourceAction;

export interface OriginalSourceCollectionClassifyOperations {
  setSourceTitleOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetSourceTitleAction,
    dispatch?: SignalDispatch,
  ) => void;
  tagSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: TagSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  untagSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: UntagSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  setSourceStatusOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetSourceStatusAction,
    dispatch?: SignalDispatch,
  ) => void;
  discardSourceOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: DiscardSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceCollectionClassifyActions = {
  setSourceTitle,
  tagSource,
  untagSource,
  setSourceStatus,
  discardSource,
};

export type OriginalSourceCollectionTasksAction =
  | CreateTaskAction
  | SetTaskStatusAction
  | AssignTaskAction
  | SetTaskDescriptionAction;

export interface OriginalSourceCollectionTasksOperations {
  createTaskOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: CreateTaskAction,
    dispatch?: SignalDispatch,
  ) => void;
  setTaskStatusOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetTaskStatusAction,
    dispatch?: SignalDispatch,
  ) => void;
  assignTaskOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: AssignTaskAction,
    dispatch?: SignalDispatch,
  ) => void;
  setTaskDescriptionOperation: (
    state: OriginalSourceCollectionGlobalState,
    action: SetTaskDescriptionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const originalSourceCollectionTasksActions = {
  createTask,
  setTaskStatus,
  assignTask,
  setTaskDescription,
};

export type OriginalSourceCollectionAction =
  | OriginalSourceCollectionCollectionAction
  | OriginalSourceCollectionCaptureAction
  | OriginalSourceCollectionIdentityAction
  | OriginalSourceCollectionClassifyAction
  | OriginalSourceCollectionTasksAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<OriginalSourceCollectionPHState> =
  OriginalSourceCollection.utils;

export function isOriginalSourceCollectionDocument(
  document: unknown,
): document is OriginalSourceCollectionDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsOriginalSourceCollectionDocument(
  document: unknown,
): asserts document is OriginalSourceCollectionDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isOriginalSourceCollectionState(
  state: unknown,
): state is OriginalSourceCollectionPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsOriginalSourceCollectionState(
  state: unknown,
): asserts state is OriginalSourceCollectionPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: OriginalSourceCollectionGlobalState =
  OriginalSourceCollection.utils.createState().global;

export const initialLocalState: OriginalSourceCollectionLocalState =
  OriginalSourceCollection.utils.createState().local;

export function defaultGlobalState(): OriginalSourceCollectionGlobalState {
  return OriginalSourceCollection.utils.createState().global;
}

export function defaultLocalState(): OriginalSourceCollectionLocalState {
  return OriginalSourceCollection.utils.createState().local;
}

export function defaultPHState(): OriginalSourceCollectionPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<OriginalSourceCollectionGlobalState>,
): OriginalSourceCollectionGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<OriginalSourceCollectionLocalState>,
): OriginalSourceCollectionLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as OriginalSourceCollectionLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<OriginalSourceCollectionGlobalState>,
  localState?: Partial<OriginalSourceCollectionLocalState>,
): OriginalSourceCollectionPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createOriginalSourceCollectionDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<OriginalSourceCollectionGlobalState>;
    local?: Partial<OriginalSourceCollectionLocalState>;
  }>,
): OriginalSourceCollectionDocument {
  return OriginalSourceCollection.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as OriginalSourceCollectionDocument;
}

export const OriginalSourceCollectionController =
  PHDocumentController.forDocumentModel<
    OriginalSourceCollectionPHState,
    OriginalSourceCollectionAction
  >(
    OriginalSourceCollection as unknown as DocumentModelModule<OriginalSourceCollectionPHState>,
  );

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
