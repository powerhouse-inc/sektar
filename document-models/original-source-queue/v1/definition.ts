/**
 * Version 1 of the OriginalSourceQueue document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const OSQStatus = ph.enum("OSQStatus", {
  description:
    "Where the queue is in its life.\n- DRAFT: still being defined; cursors and collections may be changed.\n- IN_PROGRESS: walking. Only here may values be queued or errors reported.\n- PAUSED: stopped by hand, resumable exactly where it left off.\n- FINISHED: the space is walked, or it was terminated early.",
  values: ["DRAFT", "IN_PROGRESS", "FINISHED", "PAUSED"],
});

export const OSQCollection = ph.object("OSQCollection", {
  description:
    "A queue of values a cursor can walk. Unlike a range, it is live: values may\nbe pushed while the walk is running, which is what makes discover-then-drain\nbackfills expressible.",
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String({ required: true }),
    values: ph.list(ph.Unknown({ required: true }), { required: true }),
  },
});

export const OSQDateTimeCursor = ph.object("OSQDateTimeCursor", {
  description:
    "A cursor over time, iterating INTERVALS rather than points.\n\ncurrent and next are the half-open range [current, next) — exactly the\nafter/before pair an API query wants. The final interval is clipped to last,\nso the intervals cover the span with no gap and no overhang.\n\nfirst and last set the direction of travel; counting down is the common case\nfor a backfill (newest first). Direction reverses the ORDER intervals are\nvisited in, never the orientation of one: current is always the earlier bound.",
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    description: ph.String(),
    first: ph.DateTime({ required: true }),
    last: ph.DateTime({ required: true }),
    deltaSeconds: ph.Int({ required: true }),
    position: ph.Int({ required: true }),
    current: ph.DateTime(),
    next: ph.DateTime(),
    finished: ph.Boolean({ required: true }),
    count: ph.Int({ required: true }),
  },
});

export const OSQNumberCursor = ph.object("OSQNumberCursor", {
  description:
    "A cursor over whole numbers, iterating POINTS.\n\nfirst and last set the direction of travel, so 52 -> 1 counts down. step is\ntherefore a magnitude and must be positive.",
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    description: ph.String(),
    first: ph.Int({ required: true }),
    last: ph.Int({ required: true }),
    step: ph.Int({ required: true }),
    position: ph.Int({ required: true }),
    current: ph.Int(),
    next: ph.Int(),
    finished: ph.Boolean({ required: true }),
    count: ph.Int({ required: true }),
  },
});

export const OSQCollectionCursor = ph.object("OSQCollectionCursor", {
  description:
    "A cursor over a collection. current and next are INDICES into it; the value\nitself is read from the collection, because an index outlives a value and a\nvalue does not outlive a clear.",
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    description: ph.String(),
    collection: ph.OID({ required: true }),
    position: ph.Int({ required: true }),
    current: ph.Int(),
    next: ph.Int(),
    finished: ph.Boolean({ required: true }),
    count: ph.Int({ required: true }),
  },
});

export const OSQCursor = ph.union("OSQCursor", {
  members: [OSQDateTimeCursor, OSQNumberCursor, OSQCollectionCursor],
});

export const OSQCursorValue = ph.object("OSQCursorValue", {
  description: "One cursor's reading at a moment, as recorded on an error.",
  fields: { cursor: ph.OID({ required: true }), value: ph.Unknown() },
});

export const OSQError = ph.object("OSQError", {
  description:
    "A failure, stamped with where it happened.\n\ncursors is the full tuple at the moment the error was reported, which is what\nturns a bare failure into one located at 2024, week 31, Tuesday.",
  fields: {
    id: ph.OID({ required: true }),
    message: ph.String({ required: true }),
    data: ph.Unknown(),
    cursors: ph.list(ph.ref(OSQCursorValue, { required: true }), {
      required: true,
    }),
  },
});

export const OSQMemoryEntry = ph.object("OSQMemoryEntry", {
  description: "A named scratchpad slot that survives an iteration boundary.",
  fields: { key: ph.String({ required: true }), value: ph.Unknown() },
});

export const OriginalSourceQueueState = ph.object("OriginalSourceQueueState", {
  fields: {
    description: ph.String(),
    cursors: ph.list(ph.ref(OSQCursor, { required: true }), { required: true }),
    collections: ph.list(ph.ref(OSQCollection, { required: true }), {
      required: true,
    }),
    memory: ph.list(ph.ref(OSQMemoryEntry, { required: true }), {
      required: true,
    }),
    errors: ph.list(ph.ref(OSQError, { required: true }), {
      required: true,
      description:
        "Every failure, in the order reported. The tuple on each one is what makes\na failed slice nameable rather than guessable.",
    }),
    progress: ph.Float({
      required: true,
      description:
        "Fraction of the space walked. A live estimate while a queue is growing.",
    }),
    status: ph.ref(OSQStatus, { required: true }),
    awaitingValues: ph.Boolean({
      required: true,
      description:
        "True when the walk is held up by an empty queue rather than finished.\nDistinguishes having nothing to do yet from having nothing left to do, and\ntells the ForEvery trigger to stay quiet without ending the run.",
    }),
  },
});

export const originalSourceQueueModel = defineDocumentModel({
  id: "distyra/original-source-queue",
  name: "OriginalSourceQueue",
  description:
    "Tracks the backfilling of an original source as nested loops over time, numbers and queues. A state machine rather than a data structure: the reducers advance the cursors like an odometer and calculate every derivable value, so a workflow never does arithmetic and never decides what comes next. Errors are recorded against the exact cursor tuple that produced them, so a failed slice can be named rather than guessed at.",
  extension: "osq",
  version: 1,
  author: { name: "Powerhouse", website: "https://www.powerhouse.inc/" },

  scopes: {
    global: {
      schema: OriginalSourceQueueState,
      initialValue: {
        description: null,
        cursors: [],
        collections: [],
        memory: [],
        errors: [],
        progress: 0,
        status: "DRAFT",
        awaitingValues: false,
      },
    },
  },
});
