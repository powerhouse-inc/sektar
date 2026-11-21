/**
 * Version 1 of the Expense Report document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use ExpenseReportV1 and
 * DocumentOf<typeof ExpenseReportV1> from the model instead.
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
import { ExpenseReportV1, expenseReportUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const ExpenseReport = ExpenseReportV1;

export const reducer = ExpenseReport.reducer;

export const actions = ExpenseReport.actions;

export const utils = { ...ExpenseReport.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Items": "items",
  "operation/1/SetReportDetails": "SET_REPORT_DETAILS",
  "operation/1/AddItem": "ADD_ITEM",
  "operation/1/UpdateItem": "UPDATE_ITEM",
  "operation/1/RemoveItem": "REMOVE_ITEM",
  "module/1/Approval": "approval",
  "operation/1/SubmitReport": "SUBMIT_REPORT",
  "operation/1/ApproveReport": "APPROVE_REPORT",
  "operation/1/RejectReport": "REJECT_REPORT",
  "operation/1/ReimburseReport": "REIMBURSE_REPORT",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. ExpenseReport.documentModel.global has the code-first names.
 */
export const documentModel: typeof ExpenseReport.documentModel.global = {
  ...ExpenseReport.documentModel.global,
  specifications: ExpenseReport.documentModel.global.specifications.map(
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
  expenseReportUpgradeManifest;

export type ExpenseReportGlobalState = GlobalStateOf<typeof ExpenseReport>;

export type ExpenseReportLocalState = LocalStateOf<typeof ExpenseReport>;

export type ExpenseReportPHState = PHBaseState & {
  global: ExpenseReportGlobalState;
  local: ExpenseReportLocalState;
};

export type ExpenseReportDocument = PHDocument<ExpenseReportPHState>;

export const {
  setReportDetails,
  addItem,
  updateItem,
  removeItem,
  submitReport,
  approveReport,
  rejectReport,
  reimburseReport,
} = ExpenseReport.actions;

export type SetReportDetailsAction = ReturnType<typeof setReportDetails>;

export type AddItemAction = ReturnType<typeof addItem>;

export type UpdateItemAction = ReturnType<typeof updateItem>;

export type RemoveItemAction = ReturnType<typeof removeItem>;

export type SubmitReportAction = ReturnType<typeof submitReport>;

export type ApproveReportAction = ReturnType<typeof approveReport>;

export type RejectReportAction = ReturnType<typeof rejectReport>;

export type ReimburseReportAction = ReturnType<typeof reimburseReport>;

export type ExpenseReportItemsAction =
  | SetReportDetailsAction
  | AddItemAction
  | UpdateItemAction
  | RemoveItemAction;

export interface ExpenseReportItemsOperations {
  setReportDetailsOperation: (
    state: ExpenseReportGlobalState,
    action: SetReportDetailsAction,
    dispatch?: SignalDispatch,
  ) => void;
  addItemOperation: (
    state: ExpenseReportGlobalState,
    action: AddItemAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateItemOperation: (
    state: ExpenseReportGlobalState,
    action: UpdateItemAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeItemOperation: (
    state: ExpenseReportGlobalState,
    action: RemoveItemAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const expenseReportItemsActions = {
  setReportDetails,
  addItem,
  updateItem,
  removeItem,
};

export type ExpenseReportApprovalAction =
  | SubmitReportAction
  | ApproveReportAction
  | RejectReportAction
  | ReimburseReportAction;

export interface ExpenseReportApprovalOperations {
  submitReportOperation: (
    state: ExpenseReportGlobalState,
    action: SubmitReportAction,
    dispatch?: SignalDispatch,
  ) => void;
  approveReportOperation: (
    state: ExpenseReportGlobalState,
    action: ApproveReportAction,
    dispatch?: SignalDispatch,
  ) => void;
  rejectReportOperation: (
    state: ExpenseReportGlobalState,
    action: RejectReportAction,
    dispatch?: SignalDispatch,
  ) => void;
  reimburseReportOperation: (
    state: ExpenseReportGlobalState,
    action: ReimburseReportAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const expenseReportApprovalActions = {
  submitReport,
  approveReport,
  rejectReport,
  reimburseReport,
};

export type ExpenseReportAction =
  | ExpenseReportItemsAction
  | ExpenseReportApprovalAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<ExpenseReportPHState> =
  ExpenseReport.utils;

export function isExpenseReportDocument(
  document: unknown,
): document is ExpenseReportDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsExpenseReportDocument(
  document: unknown,
): asserts document is ExpenseReportDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isExpenseReportState(
  state: unknown,
): state is ExpenseReportPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsExpenseReportState(
  state: unknown,
): asserts state is ExpenseReportPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: ExpenseReportGlobalState =
  ExpenseReport.utils.createState().global;

export const initialLocalState: ExpenseReportLocalState =
  ExpenseReport.utils.createState().local;

export function defaultGlobalState(): ExpenseReportGlobalState {
  return ExpenseReport.utils.createState().global;
}

export function defaultLocalState(): ExpenseReportLocalState {
  return ExpenseReport.utils.createState().local;
}

export function defaultPHState(): ExpenseReportPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<ExpenseReportGlobalState>,
): ExpenseReportGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<ExpenseReportLocalState>,
): ExpenseReportLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as ExpenseReportLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<ExpenseReportGlobalState>,
  localState?: Partial<ExpenseReportLocalState>,
): ExpenseReportPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createExpenseReportDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<ExpenseReportGlobalState>;
    local?: Partial<ExpenseReportLocalState>;
  }>,
): ExpenseReportDocument {
  return ExpenseReport.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as ExpenseReportDocument;
}

export const ExpenseReportController = PHDocumentController.forDocumentModel<
  ExpenseReportPHState,
  ExpenseReportAction
>(ExpenseReport as unknown as DocumentModelModule<ExpenseReportPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
