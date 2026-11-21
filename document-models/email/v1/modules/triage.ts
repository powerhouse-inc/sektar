/**
 * The Email triage operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { emailModel } from "../definition.js";
import {
  AlreadyArchivedError,
  InvalidLabelError,
  LabelNotFoundError,
  NotArchivedError,
} from "../errors.js";

export const MarkReadInput = ph.input("MarkReadInput", {
  fields: { _: ph.Boolean() },
});

export const MarkUnreadInput = ph.input("MarkUnreadInput", {
  fields: { _: ph.Boolean() },
});

export const SetFlaggedInput = ph.input("SetFlaggedInput", {
  fields: { flagged: ph.Boolean({ required: true }) },
});

export const ArchiveInput = ph.input("ArchiveInput", {
  fields: { _: ph.Boolean() },
});

export const UnarchiveInput = ph.input("UnarchiveInput", {
  fields: { _: ph.Boolean() },
});

export const AddLabelsInput = ph.input("AddLabelsInput", {
  fields: {
    labels: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const RemoveLabelsInput = ph.input("RemoveLabelsInput", {
  fields: {
    labels: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const emailTriage = emailModel.module("triage", {
  description: "Read, flagged, archived, labelled",
  operations: (scopes) => ({
    markRead: scopes.global({
      description: "Idempotent",
      input: MarkReadInput,
      reduce(state, _input, { action }) {
        state.read = true;
      },
    }),
    markUnread: scopes.global({
      description: "Idempotent",
      input: MarkUnreadInput,
      reduce(state, _input, { action }) {
        state.read = false;
      },
    }),
    setFlagged: scopes.global({
      input: SetFlaggedInput,
      reduce(state, _input, { action }) {
        state.flagged = action.input.flagged;
      },
    }),
    archive: scopes.global({
      input: ArchiveInput,
      errors: {
        AlreadyArchivedError: {
          code: "ALREADY_ARCHIVED",
          description: "The message is archived already",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status === "ARCHIVED")
          throw new AlreadyArchivedError("The message is archived already");
        state.status = "ARCHIVED";
      },
    }),
    unarchive: scopes.global({
      input: UnarchiveInput,
      errors: {
        NotArchivedError: {
          code: "NOT_ARCHIVED",
          description: "The message is not archived",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "ARCHIVED")
          throw new NotArchivedError("The message is not archived");
        state.status = "INBOX";
      },
    }),
    addLabels: scopes.global({
      input: AddLabelsInput,
      errors: {
        InvalidLabelError: {
          code: "INVALID_LABEL",
          description: "A label is empty",
        },
      },
      reduce(state, _input, { action }) {
        // Checked before anything is written: a batch with one bad label must
        // leave the message exactly as it was.
        const labels = action.input.labels.map((raw) => raw.trim());
        if (labels.some((label) => label === ""))
          throw new InvalidLabelError("A label cannot be empty");
        for (const label of labels) {
          if (!state.labels.includes(label)) state.labels.push(label);
        }
      },
    }),
    removeLabels: scopes.global({
      input: RemoveLabelsInput,
      errors: {
        LabelNotFoundError: {
          code: "LABEL_NOT_FOUND",
          description: "The message does not carry that label",
        },
      },
      reduce(state, _input, { action }) {
        const labels = action.input.labels.map((raw) => raw.trim());
        const missing = labels.find((label) => !state.labels.includes(label));
        if (missing !== undefined)
          throw new LabelNotFoundError(`No label "${missing}" on the message`);
        state.labels = state.labels.filter((label) => !labels.includes(label));
      },
    }),
  }),
});
