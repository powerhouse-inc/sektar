/**
 * Version 1 of the Contact document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const ContactKind = ph.enum("ContactKind", {
  values: ["SUPPLIER", "CUSTOMER", "BOTH", "OTHER"],
});

export const ContactStatus = ph.enum("ContactStatus", {
  values: ["ACTIVE", "ARCHIVED"],
});

export const PostalAddress = ph.object("PostalAddress", {
  fields: {
    street: ph.String(),
    postalCode: ph.String(),
    city: ph.String(),
    country: ph.String(),
  },
});

export const BankDetails = ph.object("BankDetails", {
  fields: { iban: ph.String(), bic: ph.String(), accountHolder: ph.String() },
});

export const TransactionCategory = ph.enum("TransactionCategory", {
  values: [
    "UNCATEGORIZED",
    "SALES",
    "SUPPLIES",
    "PAYROLL",
    "RENT",
    "SOFTWARE",
    "TRAVEL",
    "MARKETING",
    "TAX",
    "BANK_FEES",
    "TRANSFER",
    "OTHER",
  ],
});

export const ContactPerson = ph.object("ContactPerson", {
  fields: {
    id: ph.OID({ required: true }),
    name: ph.String({ required: true }),
    role: ph.String(),
    email: ph.String(),
    phone: ph.String(),
  },
});

export const ContactState = ph.object("ContactState", {
  fields: {
    name: ph.String(),
    kind: ph.ref(ContactKind, { required: true }),
    status: ph.ref(ContactStatus, { required: true }),
    email: ph.String(),
    phone: ph.String(),
    website: ph.String(),
    vatId: ph.String(),
    registrationNumber: ph.String(),
    address: ph.ref(PostalAddress, { required: true }),
    bank: ph.ref(BankDetails, { required: true }),
    paymentTermsDays: ph.Int({ required: true }),
    defaultCategory: ph.ref(TransactionCategory, { required: true }),
    tags: ph.list(ph.String({ required: true }), { required: true }),
    people: ph.list(ph.ref(ContactPerson, { required: true }), {
      required: true,
    }),
    notes: ph.String(),
  },
});

export const contactModel = defineDocumentModel({
  id: "sektar/contact",
  name: "Contact",
  description:
    "A supplier, customer or other business relation: identity, address, bank details, payment terms and the people behind it.",
  extension: "cnt",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: ContactState,
      initialValue: {
        name: null,
        kind: "SUPPLIER",
        status: "ACTIVE",
        email: null,
        phone: null,
        website: null,
        vatId: null,
        registrationNumber: null,
        address: {
          street: null,
          postalCode: null,
          city: null,
          country: null,
        },
        bank: {
          iban: null,
          bic: null,
          accountHolder: null,
        },
        paymentTermsDays: 30,
        defaultCategory: "UNCATEGORIZED",
        tags: [],
        people: [],
        notes: null,
      },
    },
  },
});
