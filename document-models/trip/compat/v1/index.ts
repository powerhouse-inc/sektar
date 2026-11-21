/**
 * Version 1 of the Trip document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use TripV1 and
 * DocumentOf<typeof TripV1> from the model instead.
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
import { TripV1, tripUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const Trip = TripV1;

export const reducer = Trip.reducer;

export const actions = Trip.actions;

export const utils = { ...Trip.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Trip": "trip",
  "operation/1/SetDetails": "SET_DETAILS",
  "operation/1/SetStatus": "SET_STATUS",
  "operation/1/SetTraveler": "SET_TRAVELER",
  "operation/1/SetBilling": "SET_BILLING",
  "operation/1/AddDestination": "ADD_DESTINATION",
  "operation/1/UpdateDestination": "UPDATE_DESTINATION",
  "operation/1/RemoveDestination": "REMOVE_DESTINATION",
  "module/1/Transport": "transport",
  "operation/1/AddTransport": "ADD_TRANSPORT",
  "operation/1/UpdateTransport": "UPDATE_TRANSPORT",
  "operation/1/RemoveTransport": "REMOVE_TRANSPORT",
  "module/1/Stays": "stays",
  "operation/1/AddStay": "ADD_STAY",
  "operation/1/UpdateStay": "UPDATE_STAY",
  "operation/1/RemoveStay": "REMOVE_STAY",
  "module/1/Meals": "meals",
  "operation/1/AddMeal": "ADD_MEAL",
  "operation/1/UpdateMeal": "UPDATE_MEAL",
  "operation/1/RemoveMeal": "REMOVE_MEAL",
  "module/1/Extras": "extras",
  "operation/1/AddExtra": "ADD_EXTRA",
  "operation/1/UpdateExtra": "UPDATE_EXTRA",
  "operation/1/RemoveExtra": "REMOVE_EXTRA",
  "module/1/Documents": "documents",
  "operation/1/AddAttachment": "ADD_ATTACHMENT",
  "operation/1/RemoveAttachment": "REMOVE_ATTACHMENT",
  "operation/1/AddSource": "ADD_SOURCE",
  "operation/1/RemoveSource": "REMOVE_SOURCE",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. Trip.documentModel.global has the code-first names.
 */
export const documentModel: typeof Trip.documentModel.global = {
  ...Trip.documentModel.global,
  specifications: Trip.documentModel.global.specifications.map(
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

export const { supportedVersions, latestVersion } = tripUpgradeManifest;

export type TripGlobalState = GlobalStateOf<typeof Trip>;

export type TripLocalState = LocalStateOf<typeof Trip>;

export type TripPHState = PHBaseState & {
  global: TripGlobalState;
  local: TripLocalState;
};

export type TripDocument = PHDocument<TripPHState>;

export const {
  setDetails,
  setStatus,
  setTraveler,
  setBilling,
  addDestination,
  updateDestination,
  removeDestination,
  addTransport,
  updateTransport,
  removeTransport,
  addStay,
  updateStay,
  removeStay,
  addMeal,
  updateMeal,
  removeMeal,
  addExtra,
  updateExtra,
  removeExtra,
  addAttachment,
  removeAttachment,
  addSource,
  removeSource,
} = Trip.actions;

export type SetDetailsAction = ReturnType<typeof setDetails>;

export type SetStatusAction = ReturnType<typeof setStatus>;

export type SetTravelerAction = ReturnType<typeof setTraveler>;

export type SetBillingAction = ReturnType<typeof setBilling>;

export type AddDestinationAction = ReturnType<typeof addDestination>;

export type UpdateDestinationAction = ReturnType<typeof updateDestination>;

export type RemoveDestinationAction = ReturnType<typeof removeDestination>;

export type AddTransportAction = ReturnType<typeof addTransport>;

export type UpdateTransportAction = ReturnType<typeof updateTransport>;

export type RemoveTransportAction = ReturnType<typeof removeTransport>;

export type AddStayAction = ReturnType<typeof addStay>;

export type UpdateStayAction = ReturnType<typeof updateStay>;

export type RemoveStayAction = ReturnType<typeof removeStay>;

export type AddMealAction = ReturnType<typeof addMeal>;

export type UpdateMealAction = ReturnType<typeof updateMeal>;

export type RemoveMealAction = ReturnType<typeof removeMeal>;

export type AddExtraAction = ReturnType<typeof addExtra>;

export type UpdateExtraAction = ReturnType<typeof updateExtra>;

export type RemoveExtraAction = ReturnType<typeof removeExtra>;

export type AddAttachmentAction = ReturnType<typeof addAttachment>;

export type RemoveAttachmentAction = ReturnType<typeof removeAttachment>;

export type AddSourceAction = ReturnType<typeof addSource>;

export type RemoveSourceAction = ReturnType<typeof removeSource>;

export type TripTripAction =
  | SetDetailsAction
  | SetStatusAction
  | SetTravelerAction
  | SetBillingAction
  | AddDestinationAction
  | UpdateDestinationAction
  | RemoveDestinationAction;

export interface TripTripOperations {
  setDetailsOperation: (
    state: TripGlobalState,
    action: SetDetailsAction,
    dispatch?: SignalDispatch,
  ) => void;
  setStatusOperation: (
    state: TripGlobalState,
    action: SetStatusAction,
    dispatch?: SignalDispatch,
  ) => void;
  setTravelerOperation: (
    state: TripGlobalState,
    action: SetTravelerAction,
    dispatch?: SignalDispatch,
  ) => void;
  setBillingOperation: (
    state: TripGlobalState,
    action: SetBillingAction,
    dispatch?: SignalDispatch,
  ) => void;
  addDestinationOperation: (
    state: TripGlobalState,
    action: AddDestinationAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateDestinationOperation: (
    state: TripGlobalState,
    action: UpdateDestinationAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeDestinationOperation: (
    state: TripGlobalState,
    action: RemoveDestinationAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripTripActions = {
  setDetails,
  setStatus,
  setTraveler,
  setBilling,
  addDestination,
  updateDestination,
  removeDestination,
};

export type TripTransportAction =
  | AddTransportAction
  | UpdateTransportAction
  | RemoveTransportAction;

export interface TripTransportOperations {
  addTransportOperation: (
    state: TripGlobalState,
    action: AddTransportAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateTransportOperation: (
    state: TripGlobalState,
    action: UpdateTransportAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeTransportOperation: (
    state: TripGlobalState,
    action: RemoveTransportAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripTransportActions = {
  addTransport,
  updateTransport,
  removeTransport,
};

export type TripStaysAction =
  | AddStayAction
  | UpdateStayAction
  | RemoveStayAction;

export interface TripStaysOperations {
  addStayOperation: (
    state: TripGlobalState,
    action: AddStayAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateStayOperation: (
    state: TripGlobalState,
    action: UpdateStayAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeStayOperation: (
    state: TripGlobalState,
    action: RemoveStayAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripStaysActions = { addStay, updateStay, removeStay };

export type TripMealsAction =
  | AddMealAction
  | UpdateMealAction
  | RemoveMealAction;

export interface TripMealsOperations {
  addMealOperation: (
    state: TripGlobalState,
    action: AddMealAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateMealOperation: (
    state: TripGlobalState,
    action: UpdateMealAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeMealOperation: (
    state: TripGlobalState,
    action: RemoveMealAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripMealsActions = { addMeal, updateMeal, removeMeal };

export type TripExtrasAction =
  | AddExtraAction
  | UpdateExtraAction
  | RemoveExtraAction;

export interface TripExtrasOperations {
  addExtraOperation: (
    state: TripGlobalState,
    action: AddExtraAction,
    dispatch?: SignalDispatch,
  ) => void;
  updateExtraOperation: (
    state: TripGlobalState,
    action: UpdateExtraAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeExtraOperation: (
    state: TripGlobalState,
    action: RemoveExtraAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripExtrasActions = { addExtra, updateExtra, removeExtra };

export type TripDocumentsAction =
  | AddAttachmentAction
  | RemoveAttachmentAction
  | AddSourceAction
  | RemoveSourceAction;

export interface TripDocumentsOperations {
  addAttachmentOperation: (
    state: TripGlobalState,
    action: AddAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeAttachmentOperation: (
    state: TripGlobalState,
    action: RemoveAttachmentAction,
    dispatch?: SignalDispatch,
  ) => void;
  addSourceOperation: (
    state: TripGlobalState,
    action: AddSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
  removeSourceOperation: (
    state: TripGlobalState,
    action: RemoveSourceAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const tripDocumentsActions = {
  addAttachment,
  removeAttachment,
  addSource,
  removeSource,
};

export type TripAction =
  | TripTripAction
  | TripTransportAction
  | TripStaysAction
  | TripMealsAction
  | TripExtrasAction
  | TripDocumentsAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<TripPHState> = Trip.utils;

export function isTripDocument(document: unknown): document is TripDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsTripDocument(
  document: unknown,
): asserts document is TripDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isTripState(state: unknown): state is TripPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsTripState(
  state: unknown,
): asserts state is TripPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: TripGlobalState =
  Trip.utils.createState().global;

export const initialLocalState: TripLocalState = Trip.utils.createState().local;

export function defaultGlobalState(): TripGlobalState {
  return Trip.utils.createState().global;
}

export function defaultLocalState(): TripLocalState {
  return Trip.utils.createState().local;
}

export function defaultPHState(): TripPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<TripGlobalState>,
): TripGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<TripLocalState>,
): TripLocalState {
  return { ...defaultLocalState(), ...(state || {}) } as TripLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<TripGlobalState>,
  localState?: Partial<TripLocalState>,
): TripPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createTripDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<TripGlobalState>;
    local?: Partial<TripLocalState>;
  }>,
): TripDocument {
  return Trip.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as TripDocument;
}

export const TripController = PHDocumentController.forDocumentModel<
  TripPHState,
  TripAction
>(Trip as unknown as DocumentModelModule<TripPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
