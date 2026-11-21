/**
 * The OriginalSourceCollection identity operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  originalSourceCollectionModel,
  OriginalSourceStatus,
} from "../definition.js";
import {
  AddAliasSourceNotFoundError,
  AddAliasUnnamespacedError,
  AliasAlreadyClaimedError,
  AliasNotFoundError,
  CannotMergeSourceIntoItselfError,
  CannotRemoveCanonicalIdentifierError,
  MergeAlreadyMergedError,
  MergeKeepNotFoundError,
  MergeSourceNotFoundError,
  RemoveAliasSourceNotFoundError,
  SourceNotMergedError,
  SplitSourceNotFoundError,
} from "../errors.js";

import { recalculate } from "../derived.js";

import {
  aliasesWith,
  claimantOf,
  identifiersToAbsorb,
  identifiersToReturn,
  isMerged,
  isNamespaced,
} from "../identity.js";

export const AddAliasInput = ph.input("AddAliasInput", {
  fields: {
    source: ph.OID({ required: true }),
    alias: ph.String({ required: true }),
  },
});

export const RemoveAliasInput = ph.input("RemoveAliasInput", {
  fields: {
    source: ph.OID({ required: true }),
    alias: ph.String({ required: true }),
  },
});

export const MergeSourcesInput = ph.input("MergeSourcesInput", {
  fields: {
    keep: ph.OID({ required: true }),
    merge: ph.list(ph.OID({ required: true }), { required: true }),
    mergedAt: ph.DateTime({ required: true }),
  },
});

export const SplitSourceInput = ph.input("SplitSourceInput", {
  fields: {
    source: ph.OID({ required: true }),
    status: ph.ref(OriginalSourceStatus),
  },
});

export const originalSourceCollectionIdentity =
  originalSourceCollectionModel.module("identity", {
    description:
      "Working out which captures are the same object, and folding them together without losing either.",
    operations: (scopes) => ({
      addAlias: scopes.global({
        description:
          "Tell a source it is also known by this identifier, so a later capture under it lands here.",
        input: AddAliasInput,
        errors: {
          AddAliasSourceNotFoundError: {
            code: "ADD_ALIAS_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
          AddAliasUnnamespacedError: {
            code: "ADD_ALIAS_UNNAMESPACED",
            description:
              "An alias must carry the system it came from, as system:value.",
          },
          AliasAlreadyClaimedError: {
            code: "ALIAS_ALREADY_CLAIMED",
            description:
              "Another source already answers to that identifier. An identifier belongs to at most one source; if these are the same object, merge them instead.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new AddAliasSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          const alias = action.input.alias.trim();
          if (!isNamespaced(alias)) {
            throw new AddAliasUnnamespacedError(
              `Alias "${alias}" does not name the system it came from. Use system:value, for example gmail:18f3a.`,
            );
          }

          const holder = claimantOf(state.sources, alias);
          if (holder && holder.id !== source.id) {
            // Deliberately not an automatic merge. Capture folds sources together
            // because a record arriving under both ids is evidence; someone
            // typing an alias by hand is not, so this asks them to mean it.
            throw new AliasAlreadyClaimedError(
              `Source ${holder.id} already answers to "${alias}". An identifier belongs to one source; if these are the same object, merge them.`,
            );
          }

          source.aliases = aliasesWith(source, [alias]);
          recalculate(state);
        },
      }),
      removeAlias: scopes.global({
        description:
          "Take back an identifier that turned out to belong to something else. The canonical externalId cannot be removed this way.",
        input: RemoveAliasInput,
        errors: {
          RemoveAliasSourceNotFoundError: {
            code: "REMOVE_ALIAS_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
          CannotRemoveCanonicalIdentifierError: {
            code: "CANNOT_REMOVE_CANONICAL_IDENTIFIER",
            description:
              "That is the source's canonical externalId, not an alias. Removing it would leave the source unaddressable by the system it came from.",
          },
          AliasNotFoundError: {
            code: "ALIAS_NOT_FOUND",
            description: "This source does not answer to that identifier.",
          },
        },
        reduce(state, _input, { action }) {
          const source = state.sources.find(
            (s) => s.id === action.input.source,
          );
          if (!source) {
            throw new RemoveAliasSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          const alias = action.input.alias.trim();
          if (alias === source.externalId) {
            throw new CannotRemoveCanonicalIdentifierError(
              `"${alias}" is this source's canonical externalId, not an alias. Removing it would leave the source unaddressable by the system it came from.`,
            );
          }
          if (!source.aliases.includes(alias)) {
            throw new AliasNotFoundError(
              `This source does not answer to "${alias}".`,
            );
          }
          source.aliases = source.aliases.filter((held) => held !== alias);
          recalculate(state);
        },
      }),
      mergeSources: scopes.global({
        description:
          "Fold sources into one because they are the same object. The losers are discarded carrying a pointer to the winner, and keep their own payloads and attachments — only the identity moves.",
        input: MergeSourcesInput,
        errors: {
          MergeKeepNotFoundError: {
            code: "MERGE_KEEP_NOT_FOUND",
            description:
              "There is no source with the id given as the one to keep.",
          },
          MergeSourceNotFoundError: {
            code: "MERGE_SOURCE_NOT_FOUND",
            description: "One of the sources to fold in does not exist.",
          },
          CannotMergeSourceIntoItselfError: {
            code: "CANNOT_MERGE_SOURCE_INTO_ITSELF",
            description: "A source cannot be folded into itself.",
          },
          MergeAlreadyMergedError: {
            code: "MERGE_ALREADY_MERGED",
            description:
              "That source has already been folded into another one. Split it first if it was folded into the wrong place.",
          },
        },
        reduce(state, _input, { action }) {
          const winner = state.sources.find((s) => s.id === action.input.keep);
          if (!winner) {
            throw new MergeKeepNotFoundError(
              `There is no source ${action.input.keep} to keep.`,
            );
          }

          // Everything is validated before anything is written: a merge that
          // fails halfway would leave some sources folded and others not, with no
          // record of which.
          const losers = action.input.merge.map((id) => {
            if (id === winner.id) {
              throw new CannotMergeSourceIntoItselfError(
                `Source ${id} cannot be folded into itself.`,
              );
            }
            const loser = state.sources.find((s) => s.id === id);
            if (!loser) {
              throw new MergeSourceNotFoundError(`There is no source ${id}.`);
            }
            if (isMerged(loser)) {
              throw new MergeAlreadyMergedError(
                `Source ${id} was already folded into ${String(loser.mergedInto)}. Split it first if that was wrong.`,
              );
            }
            return loser;
          });

          for (const loser of losers) {
            winner.aliases = aliasesWith(
              winner,
              identifiersToAbsorb(winner, loser),
            );
            loser.status = "DISCARDED";
            loser.mergedInto = winner.id;
            loser.mergedAt = action.input.mergedAt;
          }
          recalculate(state);
        },
      }),
      splitSource: scopes.global({
        description:
          "Undo a merge that was wrong. Restores the source and takes back from the winner exactly the identifiers this source still carries.",
        input: SplitSourceInput,
        errors: {
          SplitSourceNotFoundError: {
            code: "SPLIT_SOURCE_NOT_FOUND",
            description: "There is no source with that id.",
          },
          SourceNotMergedError: {
            code: "SOURCE_NOT_MERGED",
            description:
              "That source stands on its own, so there is no merge to undo.",
          },
        },
        reduce(state, _input, { action }) {
          const loser = state.sources.find((s) => s.id === action.input.source);
          if (!loser) {
            throw new SplitSourceNotFoundError(
              `There is no source ${action.input.source}.`,
            );
          }
          if (!isMerged(loser)) {
            throw new SourceNotMergedError(
              "That source stands on its own, so there is no merge to undo.",
            );
          }

          const winner = state.sources.find((s) => s.id === loser.mergedInto);
          if (winner) {
            // Take back only what this loser brought and nothing else still
            // depends on — undoing one merge must not quietly break another.
            const returning = new Set(
              identifiersToReturn(state.sources, winner, loser),
            );
            winner.aliases = winner.aliases.filter(
              (alias) => !returning.has(alias),
            );
          }

          loser.mergedInto = null;
          loser.mergedAt = null;
          loser.status = action.input.status ?? "NEW";
          recalculate(state);
        },
      }),
    }),
  });
