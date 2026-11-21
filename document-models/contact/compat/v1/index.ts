/**
 * Version 1 of the Contact document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use ContactV1 and
 * DocumentOf<typeof ContactV1> from the model instead.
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
import { ContactV1, contactUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const Contact = ContactV1;

export const reducer = Contact.reducer;

export const actions = Contact.actions;

export const utils = { ...Contact.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Profile": "profile",
  "operation/1/SetProfile": "SET_PROFILE",
  "operation/1/SetAddress": "SET_ADDRESS",
  "operation/1/SetBankDetails": "SET_BANK_DETAILS",
  "operation/1/SetPaymentTerms": "SET_PAYMENT_TERMS",
  "operation/1/AddTag": "ADD_TAG",
  "operation/1/RemoveTag": "REMOVE_TAG",
  "module/1/People": "people",
  "operation/1/AddPerson": "ADD_PERSON",
  "operation/1/UpdatePerson": "UPDATE_PERSON",
  "operation/1/RemovePerson": "REMOVE_PERSON",
  "module/1/Lifecycle": "lifecycle",
  "operation/1/ArchiveContact": "ARCHIVE_CONTACT",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. Contact.documentModel.global has the code-first names.
 */
export const documentModel: typeof Contact.documentModel.global = {
  ...Contact.documentModel.global,
  specifications: Contact.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = contactUpgradeManifest;

export type ContactGlobalState = GlobalStateOf<typeof Contact>;

export type ContactLocalState = LocalStateOf<typeof Contact>;

export type ContactPHState = PHBaseState & {
  global: ContactGlobalState;
  local: ContactLocalState;
};

export type ContactDocument = PHDocument<ContactPHState>;

export const {
  setProfile,
  setAddress,
  setBankDetails,
  setPaymentTerms,
  addTag,
  removeTag,
  addPerson,
  updatePerson,
  removePerson,
  archiveContact,
} = Contact.actions;

export type SetProfileAction = ReturnType<typeof setProfile>;

export type SetAddressAction = ReturnType<typeof setAddress>;

export type SetBankDetailsAction = ReturnType<typeof setBankDetails>;

export type SetPaymentTermsAction = ReturnType<typeof setPaymentTerms>;

export type AddTagAction = ReturnType<typeof addTag>;

export type RemoveTagAction = ReturnType<typeof removeTag>;

export type AddPersonAction = ReturnType<typeof addPerson>;

export type UpdatePersonAction = ReturnType<typeof updatePerson>;

export type RemovePersonAction = ReturnType<typeof removePerson>;

export type ArchiveContactAction = ReturnType<typeof archiveContact>;

export type ContactProfileAction =
  | SetProfileAction
  | SetAddressAction
  | SetBankDetailsAction
  | SetPaymentTermsAction
  | AddTagAction
  | RemoveTagAction;

export interface ContactProfileOperations {
  setProfileOperation: (
    state: ContactGlobalState,
    action: SetProfileAction,
    dispatch?: SignalDispatch,
  ) => void;
  setAddressOperation: (
    state: ContactGlobalState,
    action: SetAddressAction,
    dispatch?: SignalDispatch,
  ) => void;
  setBankDetailsOperation: (
    state: ContactGlobalState,
    action: SetBankDetailsAction,
    dispatch?: SignalDispatch,
  ) => void;
  setPaymentTermsOperation: (
    state: ContactGlobalState,
    action: SetPaymentTermsAction,
    dispatch?: SignalDispatch,
  ) => void;
  addTagOperation: (
    state: ContactGlobalState,
    action: AddTagAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeTagOperation: (
    state: ContactGlobalState,
    action: RemoveTagAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const contactProfileActions = {
  setProfile,
  setAddress,
  setBankDetails,
  setPaymentTerms,
  addTag,
  removeTag,
};

export type ContactPeopleAction =
  | AddPersonAction
  | UpdatePersonAction
  | RemovePersonAction;

export interface ContactPeopleOperations {
  addPersonOperation: (
    state: ContactGlobalState,
    action: AddPersonAction,
    dispatch?: SignalDispatch,
  ) => void;
  updatePersonOperation: (
    state: ContactGlobalState,
    action: UpdatePersonAction,
    dispatch?: SignalDispatch,
  ) => void;
  removePersonOperation: (
    state: ContactGlobalState,
    action: RemovePersonAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const contactPeopleActions = { addPerson, updatePerson, removePerson };

export type ContactLifecycleAction = ArchiveContactAction;

export interface ContactLifecycleOperations {
  archiveContactOperation: (
    state: ContactGlobalState,
    action: ArchiveContactAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const contactLifecycleActions = { archiveContact };

export type ContactAction =
  | ContactProfileAction
  | ContactPeopleAction
  | ContactLifecycleAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<ContactPHState> = Contact.utils;

export function isContactDocument(
  document: unknown,
): document is ContactDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsContactDocument(
  document: unknown,
): asserts document is ContactDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isContactState(state: unknown): state is ContactPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsContactState(
  state: unknown,
): asserts state is ContactPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: ContactGlobalState =
  Contact.utils.createState().global;

export const initialLocalState: ContactLocalState =
  Contact.utils.createState().local;

export function defaultGlobalState(): ContactGlobalState {
  return Contact.utils.createState().global;
}

export function defaultLocalState(): ContactLocalState {
  return Contact.utils.createState().local;
}

export function defaultPHState(): ContactPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<ContactGlobalState>,
): ContactGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<ContactLocalState>,
): ContactLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as ContactLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<ContactGlobalState>,
  localState?: Partial<ContactLocalState>,
): ContactPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createContactDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<ContactGlobalState>;
    local?: Partial<ContactLocalState>;
  }>,
): ContactDocument {
  return Contact.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as ContactDocument;
}

export const ContactController = PHDocumentController.forDocumentModel<
  ContactPHState,
  ContactAction
>(Contact as unknown as DocumentModelModule<ContactPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
