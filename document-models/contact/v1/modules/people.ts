/**
 * The Contact people operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { contactModel } from "../definition.js";
import { PersonNotFoundError } from "../errors.js";

export const AddPersonInput = ph.input("AddPersonInput", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String({ required: true }),
    role: ph.String(),
    email: ph.String(),
    phone: ph.String(),
  },
});

export const UpdatePersonInput = ph.input("UpdatePersonInput", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String(),
    role: ph.String(),
    email: ph.String(),
    phone: ph.String(),
  },
});

export const RemovePersonInput = ph.input("RemovePersonInput", {
  fields: { id: ph.OID({ required: true }) },
});

export const contactPeople = contactModel.module("people", {
  description: "People at the contact",
  operations: (scopes) => ({
    addPerson: scopes.global({
      input: AddPersonInput,
      reduce(state, _input, { action }) {
        state.people.push({
          id: action.input.id,
          name: action.input.name,
          role: action.input.role || null,
          email: action.input.email || null,
          phone: action.input.phone || null,
        });
      },
    }),
    updatePerson: scopes.global({
      input: UpdatePersonInput,
      errors: {
        PersonNotFoundError: {
          code: "PERSON_NOT_FOUND",
          description: "No person with that id",
        },
      },
      reduce(state, _input, { action }) {
        const person = state.people.find((p) => p.id === action.input.id);
        if (!person)
          throw new PersonNotFoundError(`Person ${action.input.id} not found`);
        if (action.input.name !== undefined && action.input.name !== null)
          person.name = action.input.name;
        if (action.input.role !== undefined) person.role = action.input.role;
        if (action.input.email !== undefined) person.email = action.input.email;
        if (action.input.phone !== undefined) person.phone = action.input.phone;
      },
    }),
    removePerson: scopes.global({
      input: RemovePersonInput,
      errors: {
        PersonNotFoundError: {
          code: "PERSON_NOT_FOUND",
          description: "No person with that id",
        },
      },
      reduce(state, _input, { action }) {
        const index = state.people.findIndex((p) => p.id === action.input.id);
        if (index === -1)
          throw new PersonNotFoundError(`Person ${action.input.id} not found`);
        state.people.splice(index, 1);
      },
    }),
  }),
});
