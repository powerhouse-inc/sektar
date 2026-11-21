/**
 * Version 1 of the Books Settings document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const BooksSettingsState = ph.object("BooksSettingsState", {
  fields: {
    baseCurrency: ph.String({
      required: true,
      description: "The currency the books add up in (ISO 4217)",
    }),
    baseCurrencyChangedAt: ph.DateTime({
      description: "When the main currency last changed",
    }),
  },
});

export const booksSettingsModel = defineDocumentModel({
  id: "sektar/books-settings",
  name: "Books Settings",
  description:
    "The settings of the books: the main currency every total is added up in.",
  extension: "bks",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: BooksSettingsState,
      initialValue: {
        baseCurrency: "EUR",
        baseCurrencyChangedAt: null,
      },
    },
  },
});
