/**
 * Version 1 of the File document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use FileV1 and
 * DocumentOf<typeof FileV1> from the model instead.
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
import { FileV1, fileUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const File = FileV1;

export const reducer = File.reducer;

export const actions = File.actions;

export const utils = { ...File.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Content": "content",
  "operation/1/SetTitle": "SET_TITLE",
  "operation/1/SetDescription": "SET_DESCRIPTION",
  "operation/1/SetAttachmentSource": "SET_ATTACHMENT_SOURCE",
  "operation/1/SetDocumentSource": "SET_DOCUMENT_SOURCE",
  "operation/1/ClearSource": "CLEAR_SOURCE",
  "module/1/Renditions": "renditions",
  "operation/1/AddRendition": "ADD_RENDITION",
  "operation/1/UpdateRendition": "UPDATE_RENDITION",
  "operation/1/RemoveRendition": "REMOVE_RENDITION",
  "module/1/Tags": "tags",
  "operation/1/AddTag": "ADD_TAG",
  "operation/1/UpdateTag": "UPDATE_TAG",
  "operation/1/RemoveTag": "REMOVE_TAG",
  "module/1/Disk": "disk",
  "operation/1/SetPlaceholder": "SET_PLACEHOLDER",
  "operation/1/ClearPlaceholder": "CLEAR_PLACEHOLDER",
  "operation/1/ApplyDiskVersion": "APPLY_DISK_VERSION",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. File.documentModel.global has the code-first names.
 */
export const documentModel: typeof File.documentModel.global = {
  ...File.documentModel.global,
  specifications: File.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = fileUpgradeManifest;

export type FileGlobalState = GlobalStateOf<typeof File>;

export type FileLocalState = LocalStateOf<typeof File>;

export type FilePHState = PHBaseState & {
  global: FileGlobalState;
  local: FileLocalState;
};

export type FileDocument = PHDocument<FilePHState>;

export const {
  setTitle,
  setDescription,
  setAttachmentSource,
  setDocumentSource,
  clearSource,
  addRendition,
  updateRendition,
  removeRendition,
  addTag,
  updateTag,
  removeTag,
  setPlaceholder,
  clearPlaceholder,
  applyDiskVersion,
} = File.actions;

export type SetTitleAction = ReturnType<typeof setTitle>;

export type SetDescriptionAction = ReturnType<typeof setDescription>;

export type SetAttachmentSourceAction = ReturnType<typeof setAttachmentSource>;

export type SetDocumentSourceAction = ReturnType<typeof setDocumentSource>;

export type ClearSourceAction = ReturnType<typeof clearSource>;

export type AddRenditionAction = ReturnType<typeof addRendition>;

export type UpdateRenditionAction = ReturnType<typeof updateRendition>;

export type RemoveRenditionAction = ReturnType<typeof removeRendition>;

export type AddTagAction = ReturnType<typeof addTag>;

export type UpdateTagAction = ReturnType<typeof updateTag>;

export type RemoveTagAction = ReturnType<typeof removeTag>;

export type SetPlaceholderAction = ReturnType<typeof setPlaceholder>;

export type ClearPlaceholderAction = ReturnType<typeof clearPlaceholder>;

export type ApplyDiskVersionAction = ReturnType<typeof applyDiskVersion>;

export type FileContentAction =
  | SetTitleAction
  | SetDescriptionAction
  | SetAttachmentSourceAction
  | SetDocumentSourceAction
  | ClearSourceAction;

export interface FileContentOperations {
  setTitleOperation: (
    state: FileGlobalState,
    action: SetTitleAction,
    dispatch?: SignalDispatch,
  ) => void;
  setDescriptionOperation: (
    state: FileGlobalState,
    action: SetDescriptionAction,
    dispatch?: SignalDispatch,
  ) => void;
  setAttachmentSourceOperation: (
    state: FileGlobalState,
    action: SetAttachmentSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  setDocumentSourceOperation: (
    state: FileGlobalState,
    action: SetDocumentSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  clearSourceOperation: (
    state: FileGlobalState,
    action: ClearSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const fileContentActions = {
  setTitle,
  setDescription,
  setAttachmentSource,
  setDocumentSource,
  clearSource,
};

export type FileRenditionsAction =
  | AddRenditionAction
  | UpdateRenditionAction
  | RemoveRenditionAction;

export interface FileRenditionsOperations {
  addRenditionOperation: (
    state: FileGlobalState,
    action: AddRenditionAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateRenditionOperation: (
    state: FileGlobalState,
    action: UpdateRenditionAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeRenditionOperation: (
    state: FileGlobalState,
    action: RemoveRenditionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const fileRenditionsActions = {
  addRendition,
  updateRendition,
  removeRendition,
};

export type FileTagsAction = AddTagAction | UpdateTagAction | RemoveTagAction;

export interface FileTagsOperations {
  addTagOperation: (
    state: FileGlobalState,
    action: AddTagAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateTagOperation: (
    state: FileGlobalState,
    action: UpdateTagAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeTagOperation: (
    state: FileGlobalState,
    action: RemoveTagAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const fileTagsActions = { addTag, updateTag, removeTag };

export type FileDiskAction =
  | SetPlaceholderAction
  | ClearPlaceholderAction
  | ApplyDiskVersionAction;

export interface FileDiskOperations {
  setPlaceholderOperation: (
    state: FileGlobalState,
    action: SetPlaceholderAction,
    dispatch?: SignalDispatch,
  ) => void;
  clearPlaceholderOperation: (
    state: FileGlobalState,
    action: ClearPlaceholderAction,
    dispatch?: SignalDispatch,
  ) => void;
  applyDiskVersionOperation: (
    state: FileGlobalState,
    action: ApplyDiskVersionAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const fileDiskActions = {
  setPlaceholder,
  clearPlaceholder,
  applyDiskVersion,
};

export type FileAction =
  | FileContentAction
  | FileRenditionsAction
  | FileTagsAction
  | FileDiskAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<FilePHState> = File.utils;

export function isFileDocument(document: unknown): document is FileDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsFileDocument(
  document: unknown,
): asserts document is FileDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isFileState(state: unknown): state is FilePHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsFileState(
  state: unknown,
): asserts state is FilePHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: FileGlobalState =
  File.utils.createState().global;

export const initialLocalState: FileLocalState = File.utils.createState().local;

export function defaultGlobalState(): FileGlobalState {
  return File.utils.createState().global;
}

export function defaultLocalState(): FileLocalState {
  return File.utils.createState().local;
}

export function defaultPHState(): FilePHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<FileGlobalState>,
): FileGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<FileLocalState>,
): FileLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as FileLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<FileGlobalState>,
  localState?: Partial<FileLocalState>,
): FilePHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createFileDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<FileGlobalState>;
    local?: Partial<FileLocalState>;
  }>,
): FileDocument {
  return File.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as FileDocument;
}

export const FileController = PHDocumentController.forDocumentModel<
  FilePHState,
  FileAction
>(File as unknown as DocumentModelModule<FilePHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
