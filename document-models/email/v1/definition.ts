/**
 * Version 1 of the Email document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const MailAccount = ph.object("MailAccount", {
  fields: { address: ph.String(), name: ph.String(), provider: ph.String() },
});

export const Mailbox = ph.object("Mailbox", {
  fields: { address: ph.String({ required: true }), name: ph.String() },
});

export const EmailHeader = ph.object("EmailHeader", {
  fields: {
    key: ph.String({ required: true }),
    value: ph.String({ required: true }),
  },
});

export const EmailAttachment = ph.object("EmailAttachment", {
  fields: {
    id: ph.OID({ required: true }),
    ref: ph.AttachmentRef({ required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String(),
    sizeBytes: ph.Int(),
    contentId: ph.String(),
    inline: ph.Boolean({ required: true }),
  },
});

export const EmailStatus = ph.enum("EmailStatus", {
  values: ["INBOX", "ARCHIVED"],
});

export const EmailState = ph.object("EmailState", {
  fields: {
    account: ph.ref(MailAccount, { required: true }),
    externalId: ph.String(),
    messageId: ph.String(),
    threadId: ph.String(),
    inReplyTo: ph.String(),
    references: ph.list(ph.String({ required: true }), { required: true }),
    subject: ph.String(),
    from: ph.list(ph.ref(Mailbox, { required: true }), { required: true }),
    to: ph.list(ph.ref(Mailbox, { required: true }), { required: true }),
    cc: ph.list(ph.ref(Mailbox, { required: true }), { required: true }),
    bcc: ph.list(ph.ref(Mailbox, { required: true }), { required: true }),
    replyTo: ph.list(ph.ref(Mailbox, { required: true }), { required: true }),
    sentAt: ph.DateTime(),
    receivedAt: ph.DateTime(),
    text: ph.String(),
    html: ph.String(),
    snippet: ph.String(),
    headers: ph.list(ph.ref(EmailHeader, { required: true }), {
      required: true,
    }),
    labels: ph.list(ph.String({ required: true }), { required: true }),
    attachments: ph.list(ph.ref(EmailAttachment, { required: true }), {
      required: true,
    }),
    status: ph.ref(EmailStatus, { required: true }),
    read: ph.Boolean({ required: true }),
    flagged: ph.Boolean({ required: true }),
    notes: ph.String(),
    source: ph.String(),
    capturedAt: ph.DateTime(),
  },
});

export const emailModel = defineDocumentModel({
  id: "sektar/email",
  name: "Email",
  description:
    "An email message as received from a mailbox such as Gmail: envelope, body, headers and the stored attachments, with the mailbox it came from and our own triage on top.",
  extension: "mail",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: EmailState,
      initialValue: {
        account: {
          address: null,
          name: null,
          provider: null,
        },
        externalId: null,
        messageId: null,
        threadId: null,
        inReplyTo: null,
        references: [],
        subject: null,
        from: [],
        to: [],
        cc: [],
        bcc: [],
        replyTo: [],
        sentAt: null,
        receivedAt: null,
        text: null,
        html: null,
        snippet: null,
        headers: [],
        labels: [],
        attachments: [],
        status: "INBOX",
        read: false,
        flagged: false,
        notes: null,
        source: null,
        capturedAt: null,
      },
    },
  },
});
