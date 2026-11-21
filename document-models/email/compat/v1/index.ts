/**
 * Version 1 of the Email document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use EmailV1 and
 * DocumentOf<typeof EmailV1> from the model instead.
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
import { EmailV1, emailUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const Email = EmailV1;

export const reducer = Email.reducer;

export const actions = Email.actions;

export const utils = { ...Email.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Message": "message",
  "operation/1/SetAccount": "SET_ACCOUNT",
  "operation/1/CaptureMessage": "CAPTURE_MESSAGE",
  "operation/1/SetNotes": "SET_NOTES",
  "module/1/Attachments": "attachments",
  "operation/1/AddAttachment": "ADD_ATTACHMENT",
  "operation/1/RemoveAttachment": "REMOVE_ATTACHMENT",
  "module/1/Triage": "triage",
  "operation/1/MarkRead": "MARK_READ",
  "operation/1/MarkUnread": "MARK_UNREAD",
  "operation/1/SetFlagged": "SET_FLAGGED",
  "operation/1/Archive": "ARCHIVE",
  "operation/1/Unarchive": "UNARCHIVE",
  "operation/1/AddLabels": "ADD_LABELS",
  "operation/1/RemoveLabels": "REMOVE_LABELS",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. Email.documentModel.global has the code-first names.
 */
export const documentModel: typeof Email.documentModel.global = {
  ...Email.documentModel.global,
  specifications: Email.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = emailUpgradeManifest;

export type EmailGlobalState = GlobalStateOf<typeof Email>;

export type EmailLocalState = LocalStateOf<typeof Email>;

export type EmailPHState = PHBaseState & {
  global: EmailGlobalState;
  local: EmailLocalState;
};

export type EmailDocument = PHDocument<EmailPHState>;

export const {
  setAccount,
  captureMessage,
  setNotes,
  addAttachment,
  removeAttachment,
  markRead,
  markUnread,
  setFlagged,
  archive,
  unarchive,
  addLabels,
  removeLabels,
} = Email.actions;

export type SetAccountAction = ReturnType<typeof setAccount>;

export type CaptureMessageAction = ReturnType<typeof captureMessage>;

export type SetNotesAction = ReturnType<typeof setNotes>;

export type AddAttachmentAction = ReturnType<typeof addAttachment>;

export type RemoveAttachmentAction = ReturnType<typeof removeAttachment>;

export type MarkReadAction = ReturnType<typeof markRead>;

export type MarkUnreadAction = ReturnType<typeof markUnread>;

export type SetFlaggedAction = ReturnType<typeof setFlagged>;

export type ArchiveAction = ReturnType<typeof archive>;

export type UnarchiveAction = ReturnType<typeof unarchive>;

export type AddLabelsAction = ReturnType<typeof addLabels>;

export type RemoveLabelsAction = ReturnType<typeof removeLabels>;

export type EmailMessageAction =
  | SetAccountAction
  | CaptureMessageAction
  | SetNotesAction;

export interface EmailMessageOperations {
  setAccountOperation: (
    state: EmailGlobalState,
    action: SetAccountAction,
    dispatch?: SignalDispatch,
  ) => void;
  captureMessageOperation: (
    state: EmailGlobalState,
    action: CaptureMessageAction,
    dispatch?: SignalDispatch,
  ) => void;
  setNotesOperation: (
    state: EmailGlobalState,
    action: SetNotesAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const emailMessageActions = { setAccount, captureMessage, setNotes };

export type EmailAttachmentsAction =
  | AddAttachmentAction
  | RemoveAttachmentAction;

export interface EmailAttachmentsOperations {
  addAttachmentOperation: (
    state: EmailGlobalState,
    action: AddAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeAttachmentOperation: (
    state: EmailGlobalState,
    action: RemoveAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const emailAttachmentsActions = { addAttachment, removeAttachment };

export type EmailTriageAction =
  | MarkReadAction
  | MarkUnreadAction
  | SetFlaggedAction
  | ArchiveAction
  | UnarchiveAction
  | AddLabelsAction
  | RemoveLabelsAction;

export interface EmailTriageOperations {
  markReadOperation: (
    state: EmailGlobalState,
    action: MarkReadAction,
    dispatch?: SignalDispatch,
  ) => void;
  markUnreadOperation: (
    state: EmailGlobalState,
    action: MarkUnreadAction,
    dispatch?: SignalDispatch,
  ) => void;
  setFlaggedOperation: (
    state: EmailGlobalState,
    action: SetFlaggedAction,
    dispatch?: SignalDispatch,
  ) => void;
  archiveOperation: (
    state: EmailGlobalState,
    action: ArchiveAction,
    dispatch?: SignalDispatch,
  ) => void;
  unarchiveOperation: (
    state: EmailGlobalState,
    action: UnarchiveAction,
    dispatch?: SignalDispatch,
  ) => void;
  addLabelsOperation: (
    state: EmailGlobalState,
    action: AddLabelsAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeLabelsOperation: (
    state: EmailGlobalState,
    action: RemoveLabelsAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const emailTriageActions = {
  markRead,
  markUnread,
  setFlagged,
  archive,
  unarchive,
  addLabels,
  removeLabels,
};

export type EmailAction =
  | EmailMessageAction
  | EmailAttachmentsAction
  | EmailTriageAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<EmailPHState> = Email.utils;

export function isEmailDocument(document: unknown): document is EmailDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsEmailDocument(
  document: unknown,
): asserts document is EmailDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isEmailState(state: unknown): state is EmailPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsEmailState(
  state: unknown,
): asserts state is EmailPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: EmailGlobalState =
  Email.utils.createState().global;

export const initialLocalState: EmailLocalState =
  Email.utils.createState().local;

export function defaultGlobalState(): EmailGlobalState {
  return Email.utils.createState().global;
}

export function defaultLocalState(): EmailLocalState {
  return Email.utils.createState().local;
}

export function defaultPHState(): EmailPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<EmailGlobalState>,
): EmailGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<EmailLocalState>,
): EmailLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as EmailLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<EmailGlobalState>,
  localState?: Partial<EmailLocalState>,
): EmailPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createEmailDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<EmailGlobalState>;
    local?: Partial<EmailLocalState>;
  }>,
): EmailDocument {
  return Email.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as EmailDocument;
}

export const EmailController = PHDocumentController.forDocumentModel<
  EmailPHState,
  EmailAction
>(Email as unknown as DocumentModelModule<EmailPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
