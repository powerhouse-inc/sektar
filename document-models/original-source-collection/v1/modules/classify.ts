/**
 * The OriginalSourceCollection classify operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  originalSourceCollectionModel,
  OriginalSourceStatus,
} from "../definition.js";
import {
  CannotRestatusMergedSourceError,
  DiscardSourceNotFoundError,
  SetSourceStatusNotFoundError,
  SetSourceTitleNotFoundError,
  TagSourceNotFoundError,
  UntagSourceNotFoundError,
} from "../errors.js";

import { recalculate } from "../derived.js";

import { isMerged, union } from "../identity.js";

export const SetSourceTitleInput = ph.input("SetSourceTitleInput", {
  fields: { source: ph.OID({ required: true }), title: ph.String() },
});

export const TagSourceInput = ph.input("TagSourceInput", {
  fields: {
    source: ph.OID({ required: true }),
    tags: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const UntagSourceInput = ph.input("UntagSourceInput", {
  fields: {
    source: ph.OID({ required: true }),
    tags: ph.list(ph.String({ required: true }), { required: true }),
  },
});

export const SetSourceStatusInput = ph.input("SetSourceStatusInput", {
  fields: {
    source: ph.OID({ required: true }),
    status: ph.ref(OriginalSourceStatus, { required: true }),
  },
});

export const DiscardSourceInput = ph.input("DiscardSourceInput", {
  fields: { source: ph.OID({ required: true }) },
});

export const originalSourceCollectionClassify =
  originalSourceCollectionModel.module("classify", {
    description:
      "Saying what something is. Additive and reversible; none of it touches the payload.",
    operations: (scopes) => ({
      setSourceTitle: scopes.global({
        description: "Title a source, when what it arrived with is unhelpful.",
        input: SetSourceTitleInput,
        errors: {
          SetSourceTitleNotFoundError: {
            code: "SET_SOURCE_TITLE_NOT_FOUND",
            description: "There is no source with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new SetSourceTitleNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          source.title = action.input.title ?? null;
        },
      }),
      tagSource: scopes.global({
        description:
          "Add tags. Tags are a set, so tagging twice is not an error.",
        input: TagSourceInput,
        errors: {
          TagSourceNotFoundError: {
            code: "TAG_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new TagSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          // A set: tagging twice is not an error, because a flow that re-runs
          // should not have to check first.
          source.tags = union(source.tags, action.input.tags);
        },
      }),
      untagSource: scopes.global({
        description:
          "Remove tags. Removing one that is not there is not an error.",
        input: UntagSourceInput,
        errors: {
          UntagSourceNotFoundError: {
            code: "UNTAG_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new UntagSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          const removing = new Set(action.input.tags.map((tag) => tag.trim()));
          source.tags = source.tags.filter((tag) => !removing.has(tag));
        },
      }),
      setSourceStatus: scopes.global({
        description:
          "Move a source through NEW, PROCESSING and COMPLETED, or discard it.",
        input: SetSourceStatusInput,
        errors: {
          SetSourceStatusNotFoundError: {
            code: "SET_SOURCE_STATUS_NOT_FOUND",
            description: "There is no source with that id.",
          },
          CannotRestatusMergedSourceError: {
            code: "CANNOT_RESTATUS_MERGED_SOURCE",
            description:
              "That source has been folded into another, so its status records the merge. Split it first if it should stand on its own again.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new SetSourceStatusNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          if (isMerged(source)) {
            // Its DISCARDED status IS the record of the merge. Letting this
            // change it would leave a source that is folded into another while
            // claiming to be live.
            throw new CannotRestatusMergedSourceError(
              `Source ${source.id} was folded into ${String(source.mergedInto)}, so its status records that. Split it first if it should stand on its own again.`,
            );
          }
          source.status = action.input.status;
          recalculate(state);
        },
      }),
      discardSource: scopes.global({
        description:
          "Ignore this one. A convenience for SET_SOURCE_STATUS, so the common decision is one obvious call.",
        input: DiscardSourceInput,
        errors: {
          DiscardSourceNotFoundError: {
            code: "DISCARD_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new DiscardSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          // Discarding something already folded in is harmless — it is already
          // discarded — so this one does not refuse.
          source.status = "DISCARDED";
          recalculate(state);
        },
      }),
    }),
  });
