/**
 * Version 2 of the Invoice document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use InvoiceV2 and
 * DocumentOf<typeof InvoiceV2> from the model instead.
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
import { InvoiceV2, invoiceUpgradeManifest } from "../../index.js";
import { type Payment } from "./schema.js";
import * as customUtils from "../../v2/utils.js";

export const Invoice = InvoiceV2;

export const reducer = Invoice.reducer;

export const actions = Invoice.actions;

export const utils = { ...Invoice.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Details": "details",
  "operation/1/SetInvoiceDetails": "SET_INVOICE_DETAILS",
  "module/1/Lines": "lines",
  "operation/1/AddLine": "ADD_LINE",
  "operation/1/UpdateLine": "UPDATE_LINE",
  "operation/1/RemoveLine": "REMOVE_LINE",
  "module/1/Lifecycle": "lifecycle",
  "operation/1/IssueInvoice": "ISSUE_INVOICE",
  "operation/1/RecordPayment": "RECORD_PAYMENT",
  "operation/1/VoidInvoice": "VOID_INVOICE",
  "module/2/Header": "header",
  "operation/2/SetHeader": "SET_HEADER",
  "operation/2/AddPrecedingInvoice": "ADD_PRECEDING_INVOICE",
  "operation/2/RemovePrecedingInvoice": "REMOVE_PRECEDING_INVOICE",
  "module/2/Parties": "parties",
  "operation/2/SetSeller": "SET_SELLER",
  "operation/2/SetBuyer": "SET_BUYER",
  "module/2/Currency": "currency",
  "operation/2/SetCurrency": "SET_CURRENCY",
  "operation/2/SetExchangeRate": "SET_EXCHANGE_RATE",
  "operation/2/RemoveExchangeRate": "REMOVE_EXCHANGE_RATE",
  "module/2/Lines": "lines",
  "operation/2/AddLine": "ADD_LINE",
  "operation/2/UpdateLine": "UPDATE_LINE",
  "operation/2/RemoveLine": "REMOVE_LINE",
  "operation/2/MoveLine": "MOVE_LINE",
  "module/2/Vat": "vat",
  "operation/2/SetVatReason": "SET_VAT_REASON",
  "operation/2/RemoveVatReason": "REMOVE_VAT_REASON",
  "module/2/Payment": "payment",
  "operation/2/SetPaymentInstructions": "SET_PAYMENT_INSTRUCTIONS",
  "module/2/Attachments": "attachments",
  "operation/2/AddAttachment": "ADD_ATTACHMENT",
  "operation/2/UpdateAttachment": "UPDATE_ATTACHMENT",
  "operation/2/RemoveAttachment": "REMOVE_ATTACHMENT",
  "operation/2/MoveAttachment": "MOVE_ATTACHMENT",
  "module/2/Lifecycle": "lifecycle",
  "operation/2/IssueInvoice": "ISSUE_INVOICE",
  "operation/2/RecordPayment": "RECORD_PAYMENT",
  "operation/2/RemovePayment": "REMOVE_PAYMENT",
  "operation/2/VoidInvoice": "VOID_INVOICE",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. Invoice.documentModel.global has the code-first names.
 */
export const documentModel: typeof Invoice.documentModel.global = {
  ...Invoice.documentModel.global,
  specifications: Invoice.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = invoiceUpgradeManifest;

export type InvoiceGlobalState = GlobalStateOf<typeof Invoice>;

export type InvoiceLocalState = LocalStateOf<typeof Invoice>;

export type InvoicePHState = PHBaseState & {
  global: InvoiceGlobalState;
  local: InvoiceLocalState;
};

export type InvoiceDocument = PHDocument<InvoicePHState>;

export const {
  setHeader,
  addPrecedingInvoice,
  removePrecedingInvoice,
  setSeller,
  setBuyer,
  setCurrency,
  setExchangeRate,
  removeExchangeRate,
  addLine,
  updateLine,
  removeLine,
  moveLine,
  setVatReason,
  removeVatReason,
  setPaymentInstructions,
  addAttachment,
  updateAttachment,
  removeAttachment,
  moveAttachment,
  issueInvoice,
  recordPayment,
  removePayment,
  voidInvoice,
} = Invoice.actions;

export type SetHeaderAction = ReturnType<typeof setHeader>;

export type AddPrecedingInvoiceAction = ReturnType<typeof addPrecedingInvoice>;

export type RemovePrecedingInvoiceAction = ReturnType<
  typeof removePrecedingInvoice
>;

export type SetSellerAction = ReturnType<typeof setSeller>;

export type SetBuyerAction = ReturnType<typeof setBuyer>;

export type SetCurrencyAction = ReturnType<typeof setCurrency>;

export type SetExchangeRateAction = ReturnType<typeof setExchangeRate>;

export type RemoveExchangeRateAction = ReturnType<typeof removeExchangeRate>;

export type AddLineAction = ReturnType<typeof addLine>;

export type UpdateLineAction = ReturnType<typeof updateLine>;

export type RemoveLineAction = ReturnType<typeof removeLine>;

export type MoveLineAction = ReturnType<typeof moveLine>;

export type SetVatReasonAction = ReturnType<typeof setVatReason>;

export type RemoveVatReasonAction = ReturnType<typeof removeVatReason>;

export type SetPaymentInstructionsAction = ReturnType<
  typeof setPaymentInstructions
>;

export type AddAttachmentAction = ReturnType<typeof addAttachment>;

export type UpdateAttachmentAction = ReturnType<typeof updateAttachment>;

export type RemoveAttachmentAction = ReturnType<typeof removeAttachment>;

export type MoveAttachmentAction = ReturnType<typeof moveAttachment>;

export type IssueInvoiceAction = ReturnType<typeof issueInvoice>;

export type RecordPaymentAction = ReturnType<typeof recordPayment>;

export type RemovePaymentAction = ReturnType<typeof removePayment>;

export type VoidInvoiceAction = ReturnType<typeof voidInvoice>;

export type InvoiceHeaderAction =
  | SetHeaderAction
  | AddPrecedingInvoiceAction
  | RemovePrecedingInvoiceAction;

export interface InvoiceHeaderOperations {
  setHeaderOperation: (
    state: InvoiceGlobalState,
    action: SetHeaderAction,
    dispatch?: SignalDispatch,
  ) => void;
  addPrecedingInvoiceOperation: (
    state: InvoiceGlobalState,
    action: AddPrecedingInvoiceAction,
    dispatch?: SignalDispatch,
  ) => void;
  removePrecedingInvoiceOperation: (
    state: InvoiceGlobalState,
    action: RemovePrecedingInvoiceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceHeaderActions = {
  setHeader,
  addPrecedingInvoice,
  removePrecedingInvoice,
};

export type InvoicePartiesAction = SetSellerAction | SetBuyerAction;

export interface InvoicePartiesOperations {
  setSellerOperation: (
    state: InvoiceGlobalState,
    action: SetSellerAction,
    dispatch?: SignalDispatch,
  ) => void;
  setBuyerOperation: (
    state: InvoiceGlobalState,
    action: SetBuyerAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoicePartiesActions = { setSeller, setBuyer };

export type InvoiceCurrencyAction =
  | SetCurrencyAction
  | SetExchangeRateAction
  | RemoveExchangeRateAction;

export interface InvoiceCurrencyOperations {
  setCurrencyOperation: (
    state: InvoiceGlobalState,
    action: SetCurrencyAction,
    dispatch?: SignalDispatch,
  ) => void;
  setExchangeRateOperation: (
    state: InvoiceGlobalState,
    action: SetExchangeRateAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeExchangeRateOperation: (
    state: InvoiceGlobalState,
    action: RemoveExchangeRateAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceCurrencyActions = {
  setCurrency,
  setExchangeRate,
  removeExchangeRate,
};

export type InvoiceLinesAction =
  | AddLineAction
  | UpdateLineAction
  | RemoveLineAction
  | MoveLineAction;

export interface InvoiceLinesOperations {
  addLineOperation: (
    state: InvoiceGlobalState,
    action: AddLineAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateLineOperation: (
    state: InvoiceGlobalState,
    action: UpdateLineAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeLineOperation: (
    state: InvoiceGlobalState,
    action: RemoveLineAction,
    dispatch?: SignalDispatch,
  ) => void;
  moveLineOperation: (
    state: InvoiceGlobalState,
    action: MoveLineAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceLinesActions = {
  addLine,
  updateLine,
  removeLine,
  moveLine,
};

export type InvoiceVatAction = SetVatReasonAction | RemoveVatReasonAction;

export interface InvoiceVatOperations {
  setVatReasonOperation: (
    state: InvoiceGlobalState,
    action: SetVatReasonAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeVatReasonOperation: (
    state: InvoiceGlobalState,
    action: RemoveVatReasonAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceVatActions = { setVatReason, removeVatReason };

export type InvoicePaymentAction = SetPaymentInstructionsAction;

export interface InvoicePaymentOperations {
  setPaymentInstructionsOperation: (
    state: InvoiceGlobalState,
    action: SetPaymentInstructionsAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoicePaymentActions = { setPaymentInstructions };

export type InvoiceAttachmentsAction =
  | AddAttachmentAction
  | UpdateAttachmentAction
  | RemoveAttachmentAction
  | MoveAttachmentAction;

export interface InvoiceAttachmentsOperations {
  addAttachmentOperation: (
    state: InvoiceGlobalState,
    action: AddAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateAttachmentOperation: (
    state: InvoiceGlobalState,
    action: UpdateAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeAttachmentOperation: (
    state: InvoiceGlobalState,
    action: RemoveAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  moveAttachmentOperation: (
    state: InvoiceGlobalState,
    action: MoveAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceAttachmentsActions = {
  addAttachment,
  updateAttachment,
  removeAttachment,
  moveAttachment,
};

export type InvoiceLifecycleAction =
  | IssueInvoiceAction
  | RecordPaymentAction
  | RemovePaymentAction
  | VoidInvoiceAction;

export interface InvoiceLifecycleOperations {
  issueInvoiceOperation: (
    state: InvoiceGlobalState,
    action: IssueInvoiceAction,
    dispatch?: SignalDispatch,
  ) => void;
  recordPaymentOperation: (
    state: InvoiceGlobalState,
    action: RecordPaymentAction,
    dispatch?: SignalDispatch,
  ) => void;
  removePaymentOperation: (
    state: InvoiceGlobalState,
    action: RemovePaymentAction,
    dispatch?: SignalDispatch,
  ) => void;
  voidInvoiceOperation: (
    state: InvoiceGlobalState,
    action: VoidInvoiceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const invoiceLifecycleActions = {
  issueInvoice,
  recordPayment,
  removePayment,
  voidInvoice,
};

export type InvoiceAction =
  | InvoiceHeaderAction
  | InvoicePartiesAction
  | InvoiceCurrencyAction
  | InvoiceLinesAction
  | InvoiceVatAction
  | InvoicePaymentAction
  | InvoiceAttachmentsAction
  | InvoiceLifecycleAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<InvoicePHState> = Invoice.utils;

export function isInvoiceDocument(
  document: unknown,
): document is InvoiceDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsInvoiceDocument(
  document: unknown,
): asserts document is InvoiceDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isInvoiceState(state: unknown): state is InvoicePHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsInvoiceState(
  state: unknown,
): asserts state is InvoicePHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: InvoiceGlobalState =
  Invoice.utils.createState().global;

export const initialLocalState: InvoiceLocalState =
  Invoice.utils.createState().local;

export function defaultGlobalState(): InvoiceGlobalState {
  return Invoice.utils.createState().global;
}

export function defaultLocalState(): InvoiceLocalState {
  return Invoice.utils.createState().local;
}

export function defaultPHState(): InvoicePHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<InvoiceGlobalState>,
): InvoiceGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<InvoiceLocalState>,
): InvoiceLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as InvoiceLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<InvoiceGlobalState>,
  localState?: Partial<InvoiceLocalState>,
): InvoicePHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createInvoiceDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<InvoiceGlobalState>;
    local?: Partial<InvoiceLocalState>;
  }>,
): InvoiceDocument {
  return Invoice.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 2, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as InvoiceDocument;
}

export const InvoiceController = PHDocumentController.forDocumentModel<
  InvoicePHState,
  InvoiceAction
>(Invoice as unknown as DocumentModelModule<InvoicePHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
