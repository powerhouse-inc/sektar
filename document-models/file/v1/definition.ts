/**
 * Version 1 of the File document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const FileSourceKind = ph.enum("FileSourceKind", {
  values: [
    "ATTACHMENT",
    "DOCUMENT",
    {
      name: "FILE_PLACEHOLDER",
      description: "A file found on disk whose bytes are not pulled yet",
    },
    {
      name: "DOCUMENT_PLACEHOLDER",
      description: "A document (.phd) found on disk that is not imported yet",
    },
  ],
});

export const FileSource = ph.object("FileSource", {
  fields: {
    kind: ph.ref(FileSourceKind, { required: true }),
    ref: ph.AttachmentRef({
      description: "ATTACHMENT: the stored bytes and what they are",
    }),
    fileName: ph.String(),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    documentId: ph.PHID({
      description:
        "DOCUMENT: the document this file stands for, its type and a cached name",
    }),
    documentType: ph.String(),
    documentName: ph.String(),
    setAt: ph.DateTime({ required: true }),
  },
});

export const FileRendition = ph.object("FileRendition", {
  fields: {
    id: ph.OID({ required: true }),
    mimeType: ph.String({
      required: true,
      description:
        "Any MIME type: text/plain, text/html, application/pdf, image/png",
    }),
    type: ph.String({
      description: "A free-form role, e.g. preview, ocr, pdf-export, thumbnail",
    }),
    label: ph.String(),
    ref: ph.AttachmentRef({ description: "Stored content" }),
    fileName: ph.String(),
    sizeBytes: ph.Int(),
    text: ph.String({ description: "Or inline text content" }),
    createdAt: ph.DateTime({ required: true }),
  },
});

export const FileTag = ph.object("FileTag", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String({ required: true }),
    color: ph.String({
      required: true,
      description:
        "A colour name from the design system: forest, sage, mint, clay, amber, info, neutral",
    }),
  },
});

export const FilePlaceholderChange = ph.enum("FilePlaceholderChange", {
  values: ["CREATE", "UPDATE", "DELETE"],
});

export const FilePlaceholderTarget = ph.enum("FilePlaceholderTarget", {
  values: ["FILE", "DOCUMENT"],
});

export const FilePlaceholder = ph.object("FilePlaceholder", {
  description: "A change found on disk by a folder sync, waiting to be pulled",
  fields: {
    change: ph.ref(FilePlaceholderChange, { required: true }),
    target: ph.ref(FilePlaceholderTarget, { required: true }),
    mappingId: ph.PHID({
      required: true,
      description: "The folder sync that found it",
    }),
    relativePath: ph.String({
      required: true,
      description: "Where it is below the mapping's local folder",
    }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    hash: ph.String({
      description:
        "SHA-256 hex of the content on disk; null when it was deleted",
    }),
    modifiedAt: ph.DateTime(),
    documentId: ph.PHID({ description: "DOCUMENT: what the .phd holds" }),
    documentType: ph.String(),
    documentName: ph.String(),
    foundAt: ph.DateTime({ required: true }),
  },
});

export const FileState = ph.object("FileState", {
  fields: {
    title: ph.String(),
    description: ph.String(),
    source: ph.ref(FileSource, {
      description:
        "The source of truth: a stored file, or another document. Null until set.",
    }),
    renditions: ph.list(ph.ref(FileRendition, { required: true }), {
      required: true,
      description:
        "Content extracted from or rendered for the source: text, html, pdf, images",
    }),
    tags: ph.list(ph.ref(FileTag, { required: true }), { required: true }),
    placeholder: ph.ref(FilePlaceholder, {
      description:
        "A change a folder sync found on disk that is not pulled yet. Null when there is none.",
    }),
  },
});

export const fileModel = defineDocumentModel({
  id: "sektar/file",
  name: "File",
  description:
    "A file in the Files drive: its source of truth (a stored attachment, or another document such as an invoice or a contact), the content extracted from or rendered for it in any MIME type (plain text, html, pdf, preview images), and a title, a description and coloured tags on top.",
  extension: "file",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: FileState,
      initialValue: {
        title: null,
        description: null,
        source: null,
        renditions: [],
        tags: [],
        placeholder: null,
      },
    },
  },
});
