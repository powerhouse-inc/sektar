/**
 * The Email attachments operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { emailModel } from "../definition.js";
import {
  AttachmentNotFoundError,
  DuplicateAttachmentError,
  InvalidFileNameError,
} from "../errors.js";

export const AddAttachmentInput = ph.input("AddAttachmentInput", {
  fields: {
    id: ph.OID({ required: true }),
    ref: ph.AttachmentRef({ required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    contentId: ph.String(),
    inline: ph.Boolean(),
  },
});

export const RemoveAttachmentInput = ph.input("RemoveAttachmentInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const emailAttachments = emailModel.module("attachments", {
  description: "Files stored beside the message",
  operations: (scopes) => ({
    addAttachment: scopes.global({
      description: "Record a stored file as part of the message",
      input: AddAttachmentInput,
      errors: {
        InvalidFileNameError: {
          code: "INVALID_FILE_NAME",
          description: "The file name is empty",
        },
        DuplicateAttachmentError: {
          code: "DUPLICATE_ATTACHMENT",
          description: "The attachment is already on the message",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const fileName = i.fileName.trim();
        if (fileName === "")
          throw new InvalidFileNameError("An attachment needs a file name");
        if (
          state.attachments.some(
            (a) =>
              a.id === i.id || (a.ref === i.ref && a.fileName === fileName),
          )
        )
          throw new DuplicateAttachmentError(
            `Attachment ${fileName} is already on the message`,
          );
        state.attachments.push({
          id: i.id,
          ref: i.ref,
          fileName,
          mimeType: i.mimeType ?? null,
          sizeBytes: i.sizeBytes ?? null,
          contentId: i.contentId ?? null,
          inline: i.inline ?? false,
        });
      },
    }),
    removeAttachment: scopes.global({
      input: RemoveAttachmentInput,
      errors: {
        AttachmentNotFoundError: {
          code: "ATTACHMENT_NOT_FOUND",
          description: "No attachment with that id",
        },
      },
      reduce(state, _input, { action }) {
        const index = state.attachments.findIndex(
          (a) => a.id === action.input.id,
        );
        if (index === -1)
          throw new AttachmentNotFoundError(
            `Attachment ${action.input.id} not found`,
          );
        state.attachments.splice(index, 1);
      },
    }),
  }),
});
