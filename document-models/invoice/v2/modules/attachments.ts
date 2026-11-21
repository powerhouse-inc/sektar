/**
 * The Invoice attachments operations of version 2: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { AttachmentRole, invoiceModel } from "../definition.js";
import {
  AttachmentLineNotFoundError,
  AttachmentNotFoundError,
  AttachmentsClosedError,
  InvalidAttachmentError,
} from "../errors.js";

import { allAttachments, locateAttachment, text } from "../rules.js";

export const AddAttachmentInput = ph.input("AddAttachmentInput", {
  fields: {
    id: ph.OID({ required: true }),
    lineId: ph.OID(),
    role: ph.ref(AttachmentRole, { required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String({ required: true }),
    ref: ph.AttachmentRef(),
    sizeBytes: ph.Int(),
    description: ph.String(),
    url: ph.URL(),
    documentId: ph.PHID(),
    addedAt: ph.DateTime({ required: true }),
  },
});

export const UpdateAttachmentInput = ph.input("UpdateAttachmentInput", {
  fields: {
    id: ph.OID({ required: true }),
    role: ph.ref(AttachmentRole),
    fileName: ph.String(),
    description: ph.String(),
    url: ph.URL(),
    documentId: ph.PHID(),
  },
});

export const RemoveAttachmentInput = ph.input("RemoveAttachmentInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const MoveAttachmentInput = ph.input("MoveAttachmentInput", {
  fields: { id: ph.OID({ required: true }), lineId: ph.OID() },
});

export const invoiceAttachments = invoiceModel.module("attachments", {
  description:
    "Documents at invoice and line level; they can be added after issuing",
  operations: (scopes) => ({
    addAttachment: scopes.global({
      description: "Attaches a document to the invoice, or to a line",
      input: AddAttachmentInput,
      errors: {
        AttachmentsClosedError: {
          code: "ATTACHMENTS_CLOSED",
          description: "A void invoice takes no attachments",
        },
        AttachmentLineNotFoundError: {
          code: "ATTACHMENT_LINE_NOT_FOUND",
          description: "No such line",
        },
        InvalidAttachmentError: {
          code: "INVALID_ATTACHMENT",
          description:
            "An attachment needs stored bytes, a URL or a document, and a unique id",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status === "VOID")
          throw new AttachmentsClosedError(
            "A void invoice takes no attachments",
          );
        const line = i.lineId
          ? state.lines.find((l) => l.id === i.lineId)
          : undefined;
        if (i.lineId && !line)
          throw new AttachmentLineNotFoundError("No such line");
        if (allAttachments(state).some((a) => a.id === i.id))
          throw new InvalidAttachmentError("The attachment id is already used");
        const fileName = i.fileName.trim();
        const mimeType = i.mimeType.trim().toLowerCase();
        if (!fileName || !mimeType)
          throw new InvalidAttachmentError(
            "An attachment needs a file name and a type",
          );
        if (!i.ref && !i.url && !i.documentId)
          throw new InvalidAttachmentError(
            "An attachment needs stored bytes, a URL or a document",
          );
        const attachment = {
          id: i.id,
          role: i.role,
          fileName,
          mimeType,
          ref: i.ref ?? null,
          sizeBytes: i.sizeBytes ?? null,
          description: text(i.description),
          url: i.url ?? null,
          documentId: i.documentId ?? null,
          addedAt: i.addedAt,
        };
        (line ? line.attachments : state.attachments).push(attachment);
      },
    }),
    updateAttachment: scopes.global({
      description: "Changes an attachment role, name or description",
      input: UpdateAttachmentInput,
      errors: {
        AttachmentsClosedError: {
          code: "ATTACHMENTS_CLOSED",
          description: "A void invoice takes no attachments",
        },
        AttachmentNotFoundError: {
          code: "ATTACHMENT_NOT_FOUND",
          description: "No such attachment",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status === "VOID")
          throw new AttachmentsClosedError(
            "A void invoice takes no attachments",
          );
        const at = locateAttachment(state, i.id);
        if (!at) throw new AttachmentNotFoundError("No such attachment");
        const attachment = at.list[at.index];
        if (i.role) attachment.role = i.role;
        if (i.fileName)
          attachment.fileName = i.fileName.trim() || attachment.fileName;
        if (i.description !== undefined)
          attachment.description = text(i.description);
        if (i.url !== undefined) attachment.url = i.url ?? null;
        if (i.documentId !== undefined)
          attachment.documentId = i.documentId ?? null;
      },
    }),
    removeAttachment: scopes.global({
      description: "Removes an attachment",
      input: RemoveAttachmentInput,
      errors: {
        AttachmentsClosedError: {
          code: "ATTACHMENTS_CLOSED",
          description: "A void invoice takes no attachments",
        },
        AttachmentNotFoundError: {
          code: "ATTACHMENT_NOT_FOUND",
          description: "No such attachment",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status === "VOID")
          throw new AttachmentsClosedError(
            "A void invoice takes no attachments",
          );
        const at = locateAttachment(state, action.input.id);
        if (!at) throw new AttachmentNotFoundError("No such attachment");
        at.list.splice(at.index, 1);
      },
    }),
    moveAttachment: scopes.global({
      description:
        "Moves an attachment to a line, or to the invoice (lineId null)",
      input: MoveAttachmentInput,
      errors: {
        AttachmentsClosedError: {
          code: "ATTACHMENTS_CLOSED",
          description: "A void invoice takes no attachments",
        },
        AttachmentNotFoundError: {
          code: "ATTACHMENT_NOT_FOUND",
          description: "No such attachment",
        },
        AttachmentLineNotFoundError: {
          code: "ATTACHMENT_LINE_NOT_FOUND",
          description: "No such line",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        if (state.status === "VOID")
          throw new AttachmentsClosedError(
            "A void invoice takes no attachments",
          );
        const at = locateAttachment(state, i.id);
        if (!at) throw new AttachmentNotFoundError("No such attachment");
        const line = i.lineId
          ? state.lines.find((l) => l.id === i.lineId)
          : undefined;
        if (i.lineId && !line)
          throw new AttachmentLineNotFoundError("No such line");
        const [attachment] = at.list.splice(at.index, 1);
        (line ? line.attachments : state.attachments).push(attachment);
      },
    }),
  }),
});
