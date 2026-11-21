/**
 * The File disk operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  fileModel,
  FilePlaceholderChange,
  FilePlaceholderTarget,
} from "../definition.js";
import {
  InvalidPlaceholderError,
  NoDiskVersionError,
  PlaceholderTargetError,
  PreviousVersionIdTakenError,
} from "../errors.js";

export const SetPlaceholderInput = ph.input("SetPlaceholderInput", {
  fields: {
    change: ph.ref(FilePlaceholderChange, { required: true }),
    target: ph.ref(FilePlaceholderTarget, { required: true }),
    mappingId: ph.PHID({ required: true }),
    relativePath: ph.String({ required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    hash: ph.String(),
    modifiedAt: ph.DateTime(),
    documentId: ph.PHID(),
    documentType: ph.String(),
    documentName: ph.String(),
    foundAt: ph.DateTime({ required: true }),
  },
});

export const ClearPlaceholderInput = ph.input("ClearPlaceholderInput", {
  fields: { _: ph.Boolean() },
});

export const ApplyDiskVersionInput = ph.input("ApplyDiskVersionInput", {
  fields: {
    ref: ph.AttachmentRef({ required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    setAt: ph.DateTime({ required: true }),
    previousId: ph.OID({
      required: true,
      description:
        "The id the replaced source gets in the renditions, as the previous version",
    }),
  },
});

export const fileDisk = fileModel.module("disk", {
  description:
    "Changes a folder sync found on disk: recorded as a placeholder, then pulled",
  operations: (scopes) => ({
    setPlaceholder: scopes.global({
      input: SetPlaceholderInput,
      errors: {
        InvalidPlaceholderError: {
          code: "INVALID_PLACEHOLDER",
          description: "A placeholder needs the path and the file name",
        },
        PlaceholderTargetError: {
          code: "PLACEHOLDER_TARGET",
          description:
            "CREATE is for a File without a source; UPDATE and DELETE are for a File with one",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const relativePath = i.relativePath.trim();
        const fileName = i.fileName.trim();
        if (!relativePath || !fileName)
          throw new InvalidPlaceholderError(
            "A placeholder needs the path and the file name",
          );
        const placeholderKind = (kind: string | undefined) =>
          kind === "FILE_PLACEHOLDER" || kind === "DOCUMENT_PLACEHOLDER";
        if (i.change === "CREATE") {
          if (state.source && !placeholderKind(state.source.kind))
            throw new PlaceholderTargetError(
              "A File that has a source is updated or deleted from disk, not created",
            );
        } else if (!state.source || placeholderKind(state.source.kind)) {
          throw new PlaceholderTargetError(
            "Only a File with a source can be updated or deleted from disk",
          );
        }
        const placeholder = {
          change: i.change,
          target: i.target,
          mappingId: i.mappingId,
          relativePath,
          fileName,
          mimeType: i.mimeType?.trim() || null,
          sizeBytes: i.sizeBytes ?? null,
          hash: i.hash ?? null,
          modifiedAt: i.modifiedAt ?? null,
          documentId: i.documentId ?? null,
          documentType: i.documentType ?? null,
          documentName: i.documentName ?? null,
          foundAt: i.foundAt,
        };
        if (i.change === "CREATE") {
          state.source = {
            kind:
              i.target === "DOCUMENT"
                ? "DOCUMENT_PLACEHOLDER"
                : "FILE_PLACEHOLDER",
            ref: null,
            fileName,
            mimeType: placeholder.mimeType,
            sizeBytes: placeholder.sizeBytes,
            documentId: placeholder.documentId,
            documentType: placeholder.documentType,
            documentName: placeholder.documentName,
            setAt: i.foundAt,
          };
          if (!state.title) state.title = fileName;
        }
        state.placeholder = placeholder;
      },
    }),
    clearPlaceholder: scopes.global({
      input: ClearPlaceholderInput,
      reduce(state, _input, { action }) {
        state.placeholder = null;
      },
    }),
    applyDiskVersion: scopes.global({
      input: ApplyDiskVersionInput,
      errors: {
        NoDiskVersionError: {
          code: "NO_DISK_VERSION",
          description: "There is no file created or updated on disk to pull",
        },
        PreviousVersionIdTakenError: {
          code: "PREVIOUS_VERSION_ID_TAKEN",
          description: "The previous version's rendition id is taken",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const pending = state.placeholder;
        if (
          !pending ||
          pending.target !== "FILE" ||
          pending.change === "DELETE"
        )
          throw new NoDiskVersionError(
            "There is no file created or updated on disk to pull",
          );
        const fileName = i.fileName.trim();
        if (!fileName) throw new NoDiskVersionError("The file name is empty");
        const previous = state.source;
        const keep = previous && previous.kind === "ATTACHMENT" && previous.ref;
        if (keep && state.renditions.some((r) => r.id === i.previousId))
          throw new PreviousVersionIdTakenError(
            `A rendition with id ${i.previousId} exists already`,
          );
        if (keep) {
          state.renditions.push({
            id: i.previousId,
            mimeType: previous.mimeType || "application/octet-stream",
            type: "previous-version",
            label: `Version of ${previous.setAt.slice(0, 10)}`,
            ref: previous.ref,
            fileName: previous.fileName,
            sizeBytes: previous.sizeBytes,
            text: null,
            createdAt: i.setAt,
          });
        }
        state.source = {
          kind: "ATTACHMENT",
          ref: i.ref,
          fileName,
          mimeType: i.mimeType?.trim() || null,
          sizeBytes: i.sizeBytes ?? null,
          documentId: null,
          documentType: null,
          documentName: null,
          setAt: i.setAt,
        };
        if (!state.title) state.title = fileName;
        state.placeholder = null;
      },
    }),
  }),
});
