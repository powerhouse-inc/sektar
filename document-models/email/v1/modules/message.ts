/**
 * The Email message operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { emailModel } from "../definition.js";
import { ExternalIdMismatchError, InvalidExternalIdError } from "../errors.js";

export const SetAccountInput = ph.input("SetAccountInput", {
  fields: { address: ph.String(), name: ph.String(), provider: ph.String() },
});

export const CapturedMailboxInput = ph.input("CapturedMailboxInput", {
  fields: { address: ph.String({ required: true }), name: ph.String() },
});

export const CapturedHeaderInput = ph.input("CapturedHeaderInput", {
  fields: {
    key: ph.String({ required: true }),
    value: ph.String({ required: true }),
  },
});

export const CaptureMessageInput = ph.input("CaptureMessageInput", {
  fields: {
    externalId: ph.String({ required: true }),
    messageId: ph.String(),
    threadId: ph.String(),
    inReplyTo: ph.String(),
    references: ph.list(ph.String({ required: true })),
    subject: ph.String(),
    from: ph.list(ph.ref(CapturedMailboxInput, { required: true }), {
      required: true,
    }),
    to: ph.list(ph.ref(CapturedMailboxInput, { required: true })),
    cc: ph.list(ph.ref(CapturedMailboxInput, { required: true })),
    bcc: ph.list(ph.ref(CapturedMailboxInput, { required: true })),
    replyTo: ph.list(ph.ref(CapturedMailboxInput, { required: true })),
    sentAt: ph.DateTime(),
    receivedAt: ph.DateTime(),
    text: ph.String(),
    html: ph.String(),
    headers: ph.list(ph.ref(CapturedHeaderInput, { required: true })),
    labels: ph.list(ph.String({ required: true })),
    source: ph.String(),
    capturedAt: ph.DateTime({ required: true }),
  },
});

export const SetNotesInput = ph.input("SetNotesInput", {
  fields: { notes: ph.String() },
});

export const emailMessage = emailModel.module("message", {
  description: "The mailbox, the captured message and our note",
  operations: (scopes) => ({
    setAccount: scopes.global({
      description: "The mailbox this message belongs to",
      input: SetAccountInput,
      reduce(state, _input, { action }) {
        const i = action.input;
        if (i.address !== undefined) state.account.address = i.address;
        if (i.name !== undefined) state.account.name = i.name;
        if (i.provider !== undefined) state.account.provider = i.provider;
      },
    }),
    captureMessage: scopes.global({
      description:
        "File the message as received: identity, envelope, body and headers in one step; a re-capture replaces them",
      input: CaptureMessageInput,
      errors: {
        InvalidExternalIdError: {
          code: "INVALID_EXTERNAL_ID",
          description:
            "The external id must be namespaced by its system, e.g. gmail:18f3a",
        },
        ExternalIdMismatchError: {
          code: "EXTERNAL_ID_MISMATCH",
          description: "The document already holds a different message",
        },
      },
      reduce(state, _input, { action }) {
        const i = action.input;
        const externalId = i.externalId.trim();
        if (!/^[a-z0-9_-]+:.+/i.test(externalId))
          throw new InvalidExternalIdError(
            `External id must be namespaced, e.g. gmail:18f3a, got "${i.externalId}"`,
          );
        if (state.externalId && state.externalId !== externalId)
          throw new ExternalIdMismatchError(
            `This document holds ${state.externalId}, not ${externalId}`,
          );
        const mailboxes = (
          list: { address: string; name?: string | null }[] | null | undefined,
        ) =>
          (list ?? []).map((m) => ({
            address: m.address,
            name: m.name ?? null,
          }));
        state.externalId = externalId;
        state.messageId = i.messageId ?? null;
        state.threadId = i.threadId ?? null;
        state.inReplyTo = i.inReplyTo ?? null;
        state.references = [...(i.references ?? [])];
        state.subject = i.subject ?? null;
        state.from = mailboxes(i.from);
        state.to = mailboxes(i.to);
        state.cc = mailboxes(i.cc);
        state.bcc = mailboxes(i.bcc);
        state.replyTo = mailboxes(i.replyTo);
        state.sentAt = i.sentAt ?? null;
        state.receivedAt = i.receivedAt ?? null;
        state.text = i.text ?? null;
        state.html = i.html ?? null;
        state.snippet = i.text
          ? i.text.replace(/\s+/g, " ").trim().slice(0, 160)
          : null;
        state.headers = (i.headers ?? []).map((h) => ({
          key: h.key,
          value: h.value,
        }));
        state.labels = [
          ...new Set(
            (i.labels ?? []).map((l) => l.trim()).filter((l) => l !== ""),
          ),
        ];
        state.source = i.source ?? state.source;
        state.capturedAt = i.capturedAt;
      },
    }),
    setNotes: scopes.global({
      description: "A note of our own beside the message",
      input: SetNotesInput,
      reduce(state, _input, { action }) {
        state.notes = action.input.notes ?? null;
      },
    }),
  }),
});
