/**
 * The Trip documents operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  TripAttachmentRole,
  tripModel,
  TripSourceKind,
} from "../definition.js";
import { DuplicateItemIdError, ItemNotFoundError } from "../errors.js";

import { itemExists } from "../items.js";

export const AddAttachmentInput = ph.input("AddAttachmentInput", {
  fields: {
    id: ph.OID({ required: true }),
    itemId: ph.OID(),
    role: ph.ref(TripAttachmentRole, { required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    ref: ph.String(),
    sizeBytes: ph.Int(),
    documentId: ph.PHID(),
    addedAt: ph.DateTime({ required: true }),
  },
});

export const RemoveAttachmentInput = ph.input("RemoveAttachmentInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const AddSourceInput = ph.input("AddSourceInput", {
  fields: {
    id: ph.OID({ required: true }),
    kind: ph.ref(TripSourceKind, { required: true }),
    documentId: ph.PHID(),
    lineId: ph.OID(),
    label: ph.String(),
    at: ph.DateTime(),
  },
});

export const RemoveSourceInput = ph.input("RemoveSourceInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const tripDocuments = tripModel.module("documents", {
  description: "Bookings, tickets and receipts, and where the trip was found",
  operations: (scopes) => ({
    addAttachment: scopes.global({
      input: AddAttachmentInput,
      errors: {
        DuplicateItemIdError: {
          code: "DUPLICATE_ITEM_ID",
          description: "An item with this id is already on the trip",
        },
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.attachments.some((a) => a.id === i.id))
          throw new DuplicateItemIdError(`Attachment ${i.id} exists`);
        if (i.itemId && !itemExists(state, i.itemId))
          throw new ItemNotFoundError(`No item ${i.itemId}`);
        state.attachments.push({
          id: i.id,
          itemId: i.itemId ?? null,
          role: i.role,
          fileName: i.fileName,
          mimeType: i.mimeType ?? null,
          ref: i.ref ?? null,
          sizeBytes: i.sizeBytes ?? null,
          documentId: i.documentId ?? null,
          addedAt: i.addedAt,
        });
      },
    }),
    removeAttachment: scopes.global({
      input: RemoveAttachmentInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const at = state.attachments.findIndex((a) => a.id === action.input.id);
        if (at < 0)
          throw new ItemNotFoundError(`No attachment ${action.input.id}`);
        state.attachments.splice(at, 1);
      },
    }),
    addSource: scopes.global({
      input: AddSourceInput,
      errors: {
        DuplicateItemIdError: {
          code: "DUPLICATE_ITEM_ID",
          description: "An item with this id is already on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.sources.some((s) => s.id === i.id))
          throw new DuplicateItemIdError(`Source ${i.id} exists`);
        state.sources.push({
          id: i.id,
          kind: i.kind,
          documentId: i.documentId ?? null,
          lineId: i.lineId ?? null,
          label: i.label ?? null,
          at: i.at ?? null,
        });
      },
    }),
    removeSource: scopes.global({
      input: RemoveSourceInput,
      errors: {
        ItemNotFoundError: {
          code: "ITEM_NOT_FOUND",
          description: "No item with this id on the trip",
        },
      },
      reduce(state, _input, { action }) {
        const at = state.sources.findIndex((s) => s.id === action.input.id);
        if (at < 0) throw new ItemNotFoundError(`No source ${action.input.id}`);
        state.sources.splice(at, 1);
      },
    }),
  }),
});
