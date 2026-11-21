/**
 * The File content operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { fileModel } from "../definition.js";
import {
  InvalidSourceDocumentTypeError,
  InvalidSourceFileNameError,
} from "../errors.js";

export const SetTitleInput = ph.input("SetTitleInput", {
  fields: { title: ph.String() },
});

export const SetDescriptionInput = ph.input("SetDescriptionInput", {
  fields: { description: ph.String() },
});

export const SetAttachmentSourceInput = ph.input("SetAttachmentSourceInput", {
  fields: {
    ref: ph.AttachmentRef({ required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    setAt: ph.DateTime({ required: true }),
  },
});

export const SetDocumentSourceInput = ph.input("SetDocumentSourceInput", {
  fields: {
    documentId: ph.PHID({ required: true }),
    documentType: ph.String({ required: true }),
    documentName: ph.String(),
    setAt: ph.DateTime({ required: true }),
  },
});

export const ClearSourceInput = ph.input("ClearSourceInput", {
  fields: { _: ph.Boolean() },
});

export const fileContent = fileModel.module("content", {
  description: "Title, description and the source of truth",
  operations: (scopes) => ({
    setTitle: scopes.global({
      description: "Rename the file; empty clears it",
      input: SetTitleInput,
      reduce(state, _input, { action }) {
        const t = action.input.title?.trim();
        state.title = t ? t : null;
      },
    }),
    setDescription: scopes.global({
      description: "Describe the file; empty clears it",
      input: SetDescriptionInput,
      reduce(state, _input, { action }) {
        const d = action.input.description?.trim();
        state.description = d ? d : null;
      },
    }),
    setAttachmentSource: scopes.global({
      description:
        "Make a stored file the source of truth, replacing any source",
      input: SetAttachmentSourceInput,
      errors: {
        InvalidSourceFileNameError: {
          code: "INVALID_SOURCE_FILE_NAME",
          description: "The source file name is empty",
        },
      },
      reduce(state, _input, { action }) {
        const fileName = action.input.fileName.trim();
        if (!fileName)
          throw new InvalidSourceFileNameError("The file name is empty");
        state.source = {
          kind: "ATTACHMENT",
          ref: action.input.ref,
          fileName,
          mimeType: action.input.mimeType?.trim() || null,
          sizeBytes: action.input.sizeBytes ?? null,
          documentId: null,
          documentType: null,
          documentName: null,
          setAt: action.input.setAt,
        };
        if (!state.title) state.title = fileName;
      },
    }),
    setDocumentSource: scopes.global({
      description:
        "Make another document the source of truth, replacing any source",
      input: SetDocumentSourceInput,
      errors: {
        InvalidSourceDocumentTypeError: {
          code: "INVALID_SOURCE_DOCUMENT_TYPE",
          description: "The source document type is empty",
        },
      },
      reduce(state, _input, { action }) {
        const documentType = action.input.documentType.trim();
        if (!documentType)
          throw new InvalidSourceDocumentTypeError(
            "The document type is empty",
          );
        const documentName = action.input.documentName?.trim() || null;
        state.source = {
          kind: "DOCUMENT",
          ref: null,
          fileName: null,
          mimeType: null,
          sizeBytes: null,
          documentId: action.input.documentId,
          documentType,
          documentName,
          setAt: action.input.setAt,
        };
        if (!state.title && documentName) state.title = documentName;
      },
    }),
    clearSource: scopes.global({
      description: "Remove the source; renditions and tags stay",
      input: ClearSourceInput,
      reduce(state, _input, { action }) {
        state.source = null;
      },
    }),
  }),
});
