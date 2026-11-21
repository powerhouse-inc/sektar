/**
 * Version 1 of the Calendar Event document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The module and what reads it, from ../../index.ts.
 * Written by ph migrate. New code can use CalendarEventV1 and
 * DocumentOf<typeof CalendarEventV1> from the model instead.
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
import { CalendarEventV1, calendarEventUpgradeManifest } from "../../index.js";
import * as customUtils from "../../v1/utils.js";

export const CalendarEvent = CalendarEventV1;

export const reducer = CalendarEvent.reducer;

export const actions = CalendarEvent.actions;

export const utils = { ...CalendarEvent.utils, ...customUtils };

/** The module and operation names the schema-first specification stored, by version and code-first name. */
const storedNames: Readonly<Record<string, string>> = {
  "module/1/Capture": "capture",
  "operation/1/CaptureEvent": "CAPTURE_EVENT",
};

/**
 * The model's document model under the module and operation names its
 * schema-first specification stored, which code may read, such as as action
 * types. CalendarEvent.documentModel.global has the code-first names.
 */
export const documentModel: typeof CalendarEvent.documentModel.global = {
  ...CalendarEvent.documentModel.global,
  specifications: CalendarEvent.documentModel.global.specifications.map(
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
  calendarEventUpgradeManifest;

export type CalendarEventGlobalState = GlobalStateOf<typeof CalendarEvent>;

export type CalendarEventLocalState = LocalStateOf<typeof CalendarEvent>;

export type CalendarEventPHState = PHBaseState & {
  global: CalendarEventGlobalState;
  local: CalendarEventLocalState;
};

export type CalendarEventDocument = PHDocument<CalendarEventPHState>;

export const { captureEvent } = CalendarEvent.actions;

export type CaptureEventAction = ReturnType<typeof captureEvent>;

export type CalendarEventCaptureAction = CaptureEventAction;

export interface CalendarEventCaptureOperations {
  captureEventOperation: (
    state: CalendarEventGlobalState,
    action: CaptureEventAction,
    dispatch?: SignalDispatch,
  ) => void;
}

export const calendarEventCaptureActions = { captureEvent };

export type CalendarEventAction = CalendarEventCaptureAction;

// Assertion functions need an explicitly typed receiver.
const modelUtils: DocumentModelUtils<CalendarEventPHState> =
  CalendarEvent.utils;

export function isCalendarEventDocument(
  document: unknown,
): document is CalendarEventDocument {
  return modelUtils.isDocumentOfType(document);
}

export function assertIsCalendarEventDocument(
  document: unknown,
): asserts document is CalendarEventDocument {
  modelUtils.assertIsDocumentOfType(document);
}

export function isCalendarEventState(
  state: unknown,
): state is CalendarEventPHState {
  return modelUtils.isStateOfType(state);
}

export function assertIsCalendarEventState(
  state: unknown,
): asserts state is CalendarEventPHState {
  modelUtils.assertIsStateOfType(state);
}

export const initialGlobalState: CalendarEventGlobalState =
  CalendarEvent.utils.createState().global;

export const initialLocalState: CalendarEventLocalState =
  CalendarEvent.utils.createState().local;

export function defaultGlobalState(): CalendarEventGlobalState {
  return CalendarEvent.utils.createState().global;
}

export function defaultLocalState(): CalendarEventLocalState {
  return CalendarEvent.utils.createState().local;
}

export function defaultPHState(): CalendarEventPHState {
  return {
    ...defaultBaseState(),
    global: defaultGlobalState(),
    local: defaultLocalState(),
  };
}

export function createGlobalState(
  state?: Partial<CalendarEventGlobalState>,
): CalendarEventGlobalState {
  return { ...defaultGlobalState(), ...(state || {}) };
}

export function createLocalState(
  state?: Partial<CalendarEventLocalState>,
): CalendarEventLocalState {
  return {
    ...defaultLocalState(),
    ...(state || {}),
  } as CalendarEventLocalState;
}

export function createState(
  baseState?: Partial<PHBaseState>,
  globalState?: Partial<CalendarEventGlobalState>,
  localState?: Partial<CalendarEventLocalState>,
): CalendarEventPHState {
  return {
    ...createBaseState(baseState?.auth, baseState?.document),
    global: createGlobalState(globalState),
    local: createLocalState(localState),
  };
}

export function createCalendarEventDocument(
  state?: Partial<{
    auth?: Partial<PHAuthState>;
    document?: Partial<PHDocumentState>;
    global?: Partial<CalendarEventGlobalState>;
    local?: Partial<CalendarEventLocalState>;
  }>,
): CalendarEventDocument {
  return CalendarEvent.utils.createDocument(
    createState(
      createBaseState(state?.auth, { version: 1, ...state?.document }),
      state?.global,
      state?.local,
    ),
  ) as CalendarEventDocument;
}

export const CalendarEventController = PHDocumentController.forDocumentModel<
  CalendarEventPHState,
  CalendarEventAction
>(CalendarEvent as unknown as DocumentModelModule<CalendarEventPHState>);

export * from "./schema.js";
export * from "./hooks.js";
export * from "./custom.js";
