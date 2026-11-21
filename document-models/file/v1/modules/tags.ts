/**
 * The File tags operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { fileModel } from "../definition.js";
import {
  DuplicateTagError,
  EmptyTagLabelError,
  InvalidTagLabelError,
  TagLabelTakenError,
  TagNotFoundError,
  UnknownTagError,
} from "../errors.js";

export const AddTagInput = ph.input("AddTagInput", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String({ required: true }),
    color: ph.String({ required: true }),
  },
});

export const UpdateTagInput = ph.input("UpdateTagInput", {
  fields: {
    id: ph.OID({ required: true }),
    label: ph.String(),
    color: ph.String(),
  },
});

export const RemoveTagInput = ph.input("RemoveTagInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const fileTags = fileModel.module("tags", {
  description: "Coloured labels",
  operations: (scopes) => ({
    addTag: scopes.global({
      description: "Tag the file; a label is unique on the file, ignoring case",
      input: AddTagInput,
      errors: {
        InvalidTagLabelError: {
          code: "INVALID_TAG_LABEL",
          description: "The tag label is empty",
        },
        DuplicateTagError: {
          code: "DUPLICATE_TAG",
          description: "The file carries that tag id or label already",
        },
      },
      reduce(state, _input, { action }) {
        const label = action.input.label.trim();
        if (!label) throw new InvalidTagLabelError("The tag label is empty");
        const taken = state.tags.some(
          (t) =>
            t.id === action.input.id ||
            t.label.toLowerCase() === label.toLowerCase(),
        );
        if (taken)
          throw new DuplicateTagError(`The file is tagged "${label}" already`);
        state.tags.push({
          id: action.input.id,
          label,
          color: action.input.color.trim() || "neutral",
        });
      },
    }),
    updateTag: scopes.global({
      description: "Rename or recolour a tag; an omitted field is kept",
      input: UpdateTagInput,
      errors: {
        UnknownTagError: {
          code: "UNKNOWN_TAG",
          description: "No tag with that id",
        },
        EmptyTagLabelError: {
          code: "EMPTY_TAG_LABEL",
          description: "The new tag label is empty",
        },
        TagLabelTakenError: {
          code: "TAG_LABEL_TAKEN",
          description: "Another tag on the file has that label",
        },
      },
      reduce(state, _input, { action }) {
        const tag = state.tags.find((t) => t.id === action.input.id);
        if (!tag)
          throw new UnknownTagError(`No tag with id ${action.input.id}`);
        if (action.input.label !== undefined && action.input.label !== null) {
          const label = action.input.label.trim();
          if (!label) throw new EmptyTagLabelError("The tag label is empty");
          if (
            state.tags.some(
              (t) =>
                t.id !== tag.id &&
                t.label.toLowerCase() === label.toLowerCase(),
            )
          )
            throw new TagLabelTakenError(
              `The file is tagged "${label}" already`,
            );
          tag.label = label;
        }
        const color = action.input.color?.trim();
        if (color) tag.color = color;
      },
    }),
    removeTag: scopes.global({
      description: "Untag the file",
      input: RemoveTagInput,
      errors: {
        TagNotFoundError: {
          code: "TAG_NOT_FOUND",
          description: "No tag with that id",
        },
      },
      reduce(state, _input, { action }) {
        const at = state.tags.findIndex((t) => t.id === action.input.id);
        if (at < 0)
          throw new TagNotFoundError(`No tag with id ${action.input.id}`);
        state.tags.splice(at, 1);
      },
    }),
  }),
});
