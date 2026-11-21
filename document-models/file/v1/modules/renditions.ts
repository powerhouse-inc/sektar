/**
 * The File renditions operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { fileModel } from "../definition.js";
import {
  DuplicateRenditionError,
  InvalidRenditionMimeTypeError,
  InvalidUpdatedMimeTypeError,
  RenditionContentError,
  RenditionNotFoundError,
  UnknownRenditionError,
} from "../errors.js";

export const AddRenditionInput = ph.input("AddRenditionInput", {
  fields: {
    id: ph.OID({ required: true }),
    mimeType: ph.String({ required: true }),
    type: ph.String(),
    label: ph.String(),
    ref: ph.AttachmentRef(),
    fileName: ph.String(),
    sizeBytes: ph.Int(),
    text: ph.String(),
    createdAt: ph.DateTime({ required: true }),
  },
});

export const UpdateRenditionInput = ph.input("UpdateRenditionInput", {
  fields: {
    id: ph.OID({ required: true }),
    mimeType: ph.String(),
    type: ph.String(),
    label: ph.String(),
  },
});

export const RemoveRenditionInput = ph.input("RemoveRenditionInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const fileRenditions = fileModel.module("renditions", {
  description: "Extracted and rendered content",
  operations: (scopes) => ({
    addRendition: scopes.global({
      description:
        "Add extracted or rendered content: stored (ref) or inline (text), exactly one",
      input: AddRenditionInput,
      errors: {
        DuplicateRenditionError: {
          code: "DUPLICATE_RENDITION",
          description: "A rendition with that id exists already",
        },
        InvalidRenditionMimeTypeError: {
          code: "INVALID_RENDITION_MIME_TYPE",
          description: "The MIME type is not of the form type/subtype",
        },
        RenditionContentError: {
          code: "RENDITION_CONTENT",
          description: "A rendition needs exactly one of ref or text",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.renditions.some((r) => r.id === i.id))
          throw new DuplicateRenditionError(
            `A rendition with id ${i.id} exists already`,
          );
        const mimeType = i.mimeType.trim().toLowerCase();
        if (
          !/^[a-z0-9][a-z0-9!#$&^_.+-]*\/[a-z0-9][a-z0-9!#$&^_.+-]*(;.*)?$/i.test(
            mimeType,
          )
        )
          throw new InvalidRenditionMimeTypeError(
            `"${i.mimeType}" is not a MIME type`,
          );
        const hasRef = Boolean(i.ref);
        const hasText = i.text !== undefined && i.text !== null;
        if (hasRef === hasText)
          throw new RenditionContentError(
            "A rendition carries either stored content (ref) or inline text, exactly one",
          );
        state.renditions.push({
          id: i.id,
          mimeType,
          type: i.type?.trim() || null,
          label: i.label?.trim() || null,
          ref: i.ref ?? null,
          fileName: i.fileName?.trim() || null,
          sizeBytes: i.sizeBytes ?? null,
          text: i.text ?? null,
          createdAt: i.createdAt,
        });
      },
    }),
    updateRendition: scopes.global({
      description:
        "Change a rendition's type, label or MIME type; an omitted field is kept, an empty one cleared",
      input: UpdateRenditionInput,
      errors: {
        UnknownRenditionError: {
          code: "UNKNOWN_RENDITION",
          description: "No rendition with that id",
        },
        InvalidUpdatedMimeTypeError: {
          code: "INVALID_UPDATED_MIME_TYPE",
          description: "The new MIME type is not of the form type/subtype",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const r = state.renditions.find((x) => x.id === i.id);
        if (!r) throw new UnknownRenditionError(`No rendition with id ${i.id}`);
        if (i.mimeType !== undefined && i.mimeType !== null) {
          const mimeType = i.mimeType.trim().toLowerCase();
          if (
            !/^[a-z0-9][a-z0-9!#$&^_.+-]*\/[a-z0-9][a-z0-9!#$&^_.+-]*(;.*)?$/i.test(
              mimeType,
            )
          )
            throw new InvalidUpdatedMimeTypeError(
              `"${i.mimeType}" is not a MIME type`,
            );
          r.mimeType = mimeType;
        }
        if (i.type !== undefined) r.type = i.type?.trim() || null;
        if (i.label !== undefined) r.label = i.label?.trim() || null;
      },
    }),
    removeRendition: scopes.global({
      description: "Drop a rendition",
      input: RemoveRenditionInput,
      errors: {
        RenditionNotFoundError: {
          code: "RENDITION_NOT_FOUND",
          description: "No rendition with that id",
        },
      },
      reduce(state, _input, { action }) {
        const at = state.renditions.findIndex((r) => r.id === action.input.id);
        if (at < 0)
          throw new RenditionNotFoundError(
            `No rendition with id ${action.input.id}`,
          );
        state.renditions.splice(at, 1);
      },
    }),
  }),
});
