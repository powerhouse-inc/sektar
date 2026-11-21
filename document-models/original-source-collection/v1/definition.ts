/**
 * Version 1 of the OriginalSourceCollection document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const OriginalSourceStatus = ph.enum("OriginalSourceStatus", {
  description:
    "Where a source, or a whole collection, stands.\n- NEW: captured, untouched.\n- PROCESSING: someone or something is working on it.\n- COMPLETED: done with.\n- DISCARDED: deliberately ignored, or folded into another source. Never\n  deleted: an original-source store that can forget is not one.",
  values: ["NEW", "PROCESSING", "COMPLETED", "DISCARDED"],
});

export const ProcessingTaskStatus = ph.enum("ProcessingTaskStatus", {
  values: ["DRAFT", "TODO", "IN_PROGRESS", "DONE", "CANCELLED"],
});

export const OSCProvenance = ph.object("OSCProvenance", {
  description: "Where this collection's contents came from, as a whole.",
  fields: {
    queue: ph.PHID({
      description:
        "The Original Source Queue that drove the capture, when one did. This is\nwhat lets the two documents be read together: the queue names the slices\nthat failed, the collection holds what the rest produced. Neither answers\nis this backfill complete on its own.",
    }),
    system: ph.String({
      description:
        "A short name for the source system: gmail, toggl, filesystem.",
    }),
    detail: ph.Unknown({
      description: "Anything else worth recording about the run, verbatim.",
    }),
  },
});

export const OSCAttachment = ph.object("OSCAttachment", {
  description:
    "A file in the attachment store.\n\nOnly the ref and a name are required. A piece that wrote the file through\ncontext.files.write gets back a ref and usually a name, but not always a mime\ntype or a size; demanding fields the source does not supply would force a\nflow to invent them, and an invented mime type is worse than an absent one.\n\nRecording the ref here is also what makes the file readable: the attachment\nport refuses a download unless the document references it.",
  fields: {
    ref: ph.AttachmentRef({ required: true }),
    fileName: ph.String({ required: true }),
    sizeBytes: ph.Int(),
    mimeType: ph.String(),
  },
});

export const OriginalSource = ph.object("OriginalSource", {
  description: "One thing that was captured.",
  fields: {
    id: ph.OID({ required: true }),
    status: ph.ref(OriginalSourceStatus, { required: true }),
    externalId: ph.String({
      required: true,
      description:
        "Canonical identifier, namespaced by its system: gmail:18f3a, sha256:9de1.\nThe namespace is required, because without it an id from one system and\nan id from another are the same key.",
    }),
    aliases: ph.list(ph.String({ required: true }), {
      required: true,
      description:
        "Every other identifier this object is known by, same shape. Capture\nmatches on these too, which is how a second sighting under a different id\nlands on the record that already exists. No identifier belongs to more\nthan one source.",
    }),
    title: ph.String(),
    origin: ph.URL(),
    content: ph.String({
      description: "Human-readable text, when the source has any.",
    }),
    payload: ph.Unknown({
      description:
        "The record exactly as received, untouched. The reason this model exists.",
    }),
    attachments: ph.list(ph.ref(OSCAttachment, { required: true }), {
      required: true,
    }),
    references: ph.list(ph.URL({ required: true }), { required: true }),
    tags: ph.list(ph.String({ required: true }), { required: true }),
    occurredAt: ph.DateTime({
      description: "When the thing happened at the source.",
    }),
    capturedAt: ph.DateTime({
      required: true,
      description:
        "When this object first entered the collection. It never moves: a merge\nkeeps the earliest sighting, so letting a re-capture push this forward\nwould make a long-known source lose a merge it should win.\n\nA different question from occurredAt, and both are needed: a 2019 email\ncaptured today is dated 2019 for analysis and today for what did this run\npick up.",
    }),
    lastSeenAt: ph.DateTime({
      required: true,
      description:
        "The most recent sighting. Equals capturedAt until it is seen again.",
    }),
    mergedInto: ph.OID({
      description:
        "Set when this source was folded into another. Its payload and attachments\nstay here; only the identity moved.",
    }),
    mergedAt: ph.DateTime(),
    mergedFrom: ph.list(ph.OID({ required: true }), {
      required: true,
      description:
        "Calculated: the sources folded into this one, so the trail is walkable both ways.",
    }),
  },
});

export const ProcessingTask = ph.object("ProcessingTask", {
  fields: {
    id: ph.OID({ required: true }),
    status: ph.ref(ProcessingTaskStatus, { required: true }),
    owner: ph.String(),
    description: ph.String(),
    source: ph.OID({
      description:
        "The source this is about. Absent means it is about the batch.",
    }),
    createdAt: ph.DateTime({ required: true }),
  },
});

export const OSCCounts = ph.object("OSCCounts", {
  description:
    "Calculated. What a person wants to know without counting a list.",
  fields: {
    total: ph.Int({ required: true }),
    new: ph.Int({ required: true }),
    processing: ph.Int({ required: true }),
    completed: ph.Int({ required: true }),
    discarded: ph.Int({ required: true }),
    merged: ph.Int({ required: true }),
    openTasks: ph.Int({ required: true }),
  },
});

export const OriginalSourceCollectionState = ph.object(
  "OriginalSourceCollectionState",
  {
    fields: {
      title: ph.String(),
      description: ph.String(),
      provenance: ph.ref(OSCProvenance),
      sources: ph.list(ph.ref(OriginalSource, { required: true }), {
        required: true,
      }),
      tasks: ph.list(ph.ref(ProcessingTask, { required: true }), {
        required: true,
      }),
      status: ph.ref(OriginalSourceStatus, {
        required: true,
        description:
          "Calculated from the sources, except DISCARDED which is set: abandoning a\nwhole collection is a decision, not a roll-up.",
      }),
      counts: ph.ref(OSCCounts, { required: true }),
    },
  },
);

export const originalSourceCollectionModel = defineDocumentModel({
  id: "distyra/original-source-collection",
  name: "OriginalSourceCollection",
  description:
    "Holds original source data as it arrived, before anyone decided what it means. Capture never transforms and nothing is ever destroyed: DISCARDED is how you say ignore this, and there is no delete. Sources are resolved by namespaced identifier rather than by position, so re-running a backfill updates what it already captured instead of duplicating it, and a second sighting of the same object under a different id lands on the record that already exists. Companion to the Original Source Queue: the queue names the slices that failed, the collection holds what the rest produced.",
  extension: "osc",
  version: 1,
  author: { name: "Powerhouse", website: "https://www.powerhouse.inc/" },

  scopes: {
    global: {
      schema: OriginalSourceCollectionState,
      initialValue: {
        title: null,
        description: null,
        provenance: null,
        sources: [],
        tasks: [],
        status: "NEW",
        counts: {
          total: 0,
          new: 0,
          processing: 0,
          completed: 0,
          discarded: 0,
          merged: 0,
          openTasks: 0,
        },
      },
    },
  },
});
