/**
 * Version 1 of the Invoice document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const InvoiceDirection = ph.enum("InvoiceDirection", {
  values: ["OUTGOING", "INCOMING"],
});

export const InvoiceStatus = ph.enum("InvoiceStatus", {
  values: ["DRAFT", "OPEN", "PAID", "VOID"],
});

export const Party = ph.object("Party", {
  fields: {
    name: ph.String(),
    contactId: ph.String(),
    email: ph.String(),
    vatId: ph.String(),
    address: ph.String(),
  },
});

export const InvoiceLine = ph.object("InvoiceLine", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String({ required: true }),
    quantity: ph.Float({ required: true }),
    unitPrice: ph.Float({ required: true }),
    vatRate: ph.Float({ required: true }),
  },
});

export const PaymentMethod = ph.enum("PaymentMethod", {
  values: ["BANK_TRANSFER", "CARD", "CASH", "OTHER"],
});

export const Payment = ph.object("Payment", {
  fields: {
    id: ph.OID({ required: true }),
    paidAt: ph.DateTime({ required: true }),
    amount: ph.Float({ required: true }),
    method: ph.ref(PaymentMethod, { required: true }),
    transactionId: ph.String(),
  },
});

export const InvoiceState = ph.object("InvoiceState", {
  fields: {
    direction: ph.ref(InvoiceDirection, { required: true }),
    number: ph.String(),
    status: ph.ref(InvoiceStatus, { required: true }),
    counterparty: ph.ref(Party, { required: true }),
    issuedAt: ph.DateTime(),
    dueAt: ph.DateTime(),
    currency: ph.String({ required: true }),
    lines: ph.list(ph.ref(InvoiceLine, { required: true }), { required: true }),
    payments: ph.list(ph.ref(Payment, { required: true }), { required: true }),
    reference: ph.String(),
    notes: ph.String(),
    voidReason: ph.String(),
  },
});

export const invoiceModel = defineDocumentModel({
  id: "sektar/invoice",
  name: "Invoice",
  description:
    "An outgoing (receivable) or incoming (payable) invoice or credit note, aligned to EN 16931 / Peppol BIS Billing 3.0: parties, lines with a VAT category, VAT exemption reasons, currencies and exchange rates, forward-billed costs, payment instructions, attachments at invoice and line level, and the payments that settle it.",
  extension: "inv",
  version: 1,
  author: { name: "Sektar", website: "https://sektar.example" },

  scopes: {
    global: {
      schema: InvoiceState,
      initialValue: {
        direction: "OUTGOING",
        number: null,
        status: "DRAFT",
        counterparty: {
          name: null,
          contactId: null,
          email: null,
          vatId: null,
          address: null,
        },
        issuedAt: null,
        dueAt: null,
        currency: "EUR",
        lines: [],
        payments: [],
        reference: null,
        notes: null,
        voidReason: null,
      },
    },
  },
});
