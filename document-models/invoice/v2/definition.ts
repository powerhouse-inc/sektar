/**
 * Version 2 of the Invoice document model: its metadata, state types
 * and the types its modules share. Each module declares the inputs only its own
 * operations use. Migrated from the stored schema-first specification by
 * ph migrate; with the modules, this file is now the model's source of truth.
 */
import { defineDocumentModel, ph } from "document-model";

export const InvoiceKind = ph.enum("InvoiceKind", {
  values: ["INVOICE", "CREDIT_NOTE"],
});

export const InvoiceDirection = ph.enum("InvoiceDirection", {
  values: ["OUTGOING", "INCOMING"],
});

export const InvoiceStatus = ph.enum("InvoiceStatus", {
  values: ["DRAFT", "OPEN", "PAID", "VOID"],
});

export const InvoicePeriod = ph.object("InvoicePeriod", {
  fields: { start: ph.DateTime(), end: ph.DateTime() },
});

export const ExchangeRate = ph.object("ExchangeRate", {
  fields: {
    base: ph.String({ required: true }),
    quote: ph.String({ required: true }),
    rate: ph.Float({ required: true }),
    date: ph.DateTime({ description: "The day the rate applies to" }),
    source: ph.String({
      description: "Where the rate comes from, e.g. ECB, a bank statement",
    }),
  },
});

export const InvoiceParty = ph.object("InvoiceParty", {
  fields: {
    name: ph.String({ description: "BT-27 / BT-44" }),
    contactId: ph.PHID(),
    vatId: ph.String({ description: "BT-31 / BT-48, with the country prefix" }),
    registrationId: ph.String({ description: "BT-30 / BT-47" }),
    registrationScheme: ph.String({
      description:
        "ISO 6523 ICD scheme of the registration id, e.g. 0208 (BE), 0184 (DK), 0183 (CH)",
    }),
    endpointId: ph.String({ description: "BT-34 / BT-49: the Peppol address" }),
    endpointScheme: ph.String(),
    email: ph.String(),
    phone: ph.String(),
    street: ph.String(),
    additionalStreet: ph.String(),
    postalCode: ph.String(),
    city: ph.String(),
    region: ph.String(),
    country: ph.String({ description: "ISO 3166-1 alpha-2" }),
  },
});

export const InvoiceReferences = ph.object("InvoiceReferences", {
  fields: {
    buyerReference: ph.String({ description: "BT-10" }),
    orderReference: ph.String({ description: "BT-13" }),
    contractReference: ph.String({ description: "BT-12" }),
    projectReference: ph.String({ description: "BT-11" }),
  },
});

export const PrecedingInvoice = ph.object("PrecedingInvoice", {
  fields: {
    id: ph.OID({ required: true }),
    number: ph.String({ required: true, description: "BT-25" }),
    issuedAt: ph.DateTime({ description: "BT-26" }),
    documentId: ph.PHID({
      description: "The corrected invoice, when it is a document here",
    }),
  },
});

export const VatCategory = ph.enum("VatCategory", {
  values: [
    { name: "STANDARD", description: "S" },
    { name: "ZERO_RATED", description: "Z" },
    { name: "EXEMPT", description: "E" },
    { name: "REVERSE_CHARGE", description: "AE" },
    { name: "INTRA_COMMUNITY", description: "K" },
    { name: "EXPORT", description: "G" },
    { name: "OUTSIDE_SCOPE", description: "O" },
  ],
});

export const OriginalAmount = ph.object("OriginalAmount", {
  fields: {
    amount: ph.Float({ required: true }),
    currency: ph.String({ required: true }),
    rate: ph.Float({
      description:
        "1 original currency = rate invoice currency; null uses the invoice's exchange rates",
    }),
    reference: ph.String({
      description: "The supplier's invoice or receipt number",
    }),
  },
});

export const AttachmentRole = ph.enum("AttachmentRole", {
  values: [
    {
      name: "ISSUED_COPY",
      description: "The invoice as issued, e.g. the PDF that was sent",
    },
    { name: "SOURCE", description: "The editable original, e.g. the .docx" },
    "SUPPORTING",
    "RECEIPT",
    "TIMESHEET",
    "OTHER",
  ],
});

export const InvoiceAttachment = ph.object("InvoiceAttachment", {
  fields: {
    id: ph.OID({ required: true }),
    role: ph.ref(AttachmentRole, { required: true }),
    fileName: ph.String({ required: true }),
    mimeType: ph.String({ required: true }),
    ref: ph.AttachmentRef({ description: "Stored bytes" }),
    sizeBytes: ph.Int(),
    description: ph.String({ description: "BT-123" }),
    url: ph.URL({ description: "BT-124: an external location" }),
    documentId: ph.PHID({
      description:
        "A document here that holds it, e.g. a File in the Files drive",
    }),
    addedAt: ph.DateTime({ required: true }),
  },
});

export const InvoiceLine = ph.object("InvoiceLine", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String({ required: true, description: "BT-153" }),
    note: ph.String({ description: "BT-127" }),
    quantity: ph.Float({
      required: true,
      description: "BT-129: negative for a deduction",
    }),
    unitCode: ph.String({
      required: true,
      description: "BT-130: UN/ECE Rec 20, e.g. C62 (unit), HUR (hour), DAY",
    }),
    unitPrice: ph.Float({
      required: true,
      description: "BT-146, in the invoice currency; never negative",
    }),
    vatCategory: ph.ref(VatCategory, { required: true, description: "BT-151" }),
    vatRate: ph.Float({ required: true, description: "BT-152, percent" }),
    category: ph.String({
      description:
        "BT-133: the buyer's accounting reference, e.g. Software, Travel",
    }),
    period: ph.ref(InvoicePeriod, { description: "BG-26" }),
    original: ph.ref(OriginalAmount, {
      description: "A forward-billed cost: what it cost, in its own currency",
    }),
    attachments: ph.list(ph.ref(InvoiceAttachment, { required: true }), {
      required: true,
      description: "Receipts and other evidence for this line",
    }),
  },
});

export const VatReason = ph.object("VatReason", {
  fields: {
    category: ph.ref(VatCategory, { required: true }),
    code: ph.String({ description: "BT-121: a VATEX code, e.g. VATEX-EU-AE" }),
    text: ph.String({ description: "BT-120: the legal mention as printed" }),
  },
});

export const PaymentInstructions = ph.object("PaymentInstructions", {
  fields: {
    meansCode: ph.String({
      description:
        "BT-81: UNCL 4461, e.g. 30 or 58 (credit transfer), 48 (card), ZZZ (mutually defined)",
    }),
    meansText: ph.String({ description: "BT-82" }),
    account: ph.String({
      description:
        "BT-84: an IBAN, or another account such as a wallet address",
    }),
    accountName: ph.String({ description: "BT-85" }),
    bic: ph.String({ description: "BT-86" }),
    remittance: ph.String({ description: "BT-83" }),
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
    kind: ph.ref(InvoiceKind, {
      required: true,
      description: "BT-3: an invoice (380) or a credit note (381)",
    }),
    direction: ph.ref(InvoiceDirection, { required: true }),
    status: ph.ref(InvoiceStatus, { required: true }),
    number: ph.String({ description: "BT-1" }),
    subject: ph.String({
      description:
        "What the invoice is for, e.g. Powerhouse expenses, January 2026",
    }),
    issuedAt: ph.DateTime({ description: "BT-2" }),
    dueAt: ph.DateTime({ description: "BT-9" }),
    deliveredAt: ph.DateTime({ description: "BT-72" }),
    period: ph.ref(InvoicePeriod, { description: "BG-14" }),
    currency: ph.String({ required: true, description: "BT-5" }),
    vatCurrency: ph.String({
      description:
        "BT-6: the currency VAT is accounted in, when it is not the invoice currency",
    }),
    exchangeRates: ph.list(ph.ref(ExchangeRate, { required: true }), {
      required: true,
      description:
        "1 base = rate quote. Converts forward-billed costs and the VAT total (BT-111).",
    }),
    seller: ph.ref(InvoiceParty, { required: true, description: "BG-4" }),
    buyer: ph.ref(InvoiceParty, { required: true, description: "BG-7" }),
    references: ph.ref(InvoiceReferences, { required: true }),
    precedingInvoices: ph.list(ph.ref(PrecedingInvoice, { required: true }), {
      required: true,
      description: "BG-3: the invoices a credit note corrects",
    }),
    lines: ph.list(ph.ref(InvoiceLine, { required: true }), {
      required: true,
      description: "BG-25",
    }),
    vatReasons: ph.list(ph.ref(VatReason, { required: true }), {
      required: true,
      description: "BT-120/121 per VAT category (BG-23)",
    }),
    paymentInstructions: ph.ref(PaymentInstructions, {
      required: true,
      description: "BG-16",
    }),
    paymentTerms: ph.String({ description: "BT-20" }),
    roundingAmount: ph.Float({ description: "BT-114" }),
    notes: ph.String({ description: "BT-22" }),
    attachments: ph.list(ph.ref(InvoiceAttachment, { required: true }), {
      required: true,
      description: "BG-24: documents at invoice level",
    }),
    payments: ph.list(ph.ref(Payment, { required: true }), { required: true }),
    voidReason: ph.String(),
  },
});

export const SetBuyerInput = ph.input("SetBuyerInput", {
  fields: {
    name: ph.String(),
    contactId: ph.PHID(),
    vatId: ph.String(),
    registrationId: ph.String(),
    registrationScheme: ph.String(),
    endpointId: ph.String(),
    endpointScheme: ph.String(),
    email: ph.String(),
    phone: ph.String(),
    street: ph.String(),
    additionalStreet: ph.String(),
    postalCode: ph.String(),
    city: ph.String(),
    region: ph.String(),
    country: ph.String(),
  },
});

export const UpdateLineInput = ph.input("UpdateLineInput", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String(),
    note: ph.String(),
    quantity: ph.Float(),
    unitCode: ph.String(),
    unitPrice: ph.Float(),
    vatCategory: ph.ref(VatCategory),
    vatRate: ph.Float(),
    category: ph.String(),
    periodStart: ph.DateTime(),
    periodEnd: ph.DateTime(),
    originalAmount: ph.Float(),
    originalCurrency: ph.String(),
    originalRate: ph.Float(),
    originalReference: ph.String(),
  },
});

export const invoiceModel = defineDocumentModel({
  id: "sektar/invoice",
  name: "Invoice",
  description:
    "An outgoing (receivable) or incoming (payable) invoice or credit note, aligned to EN 16931 / Peppol BIS Billing 3.0: parties, lines with a VAT category, VAT exemption reasons, currencies and exchange rates, forward-billed costs, payment instructions, attachments at invoice and line level, and the payments that settle it.",
  extension: "inv",
  version: 2,
  author: { name: "Sektar", website: "https://sektar.example" },
  changeLog: [
    "Aligned to EN 16931 / Peppol BIS Billing 3.0: invoice or credit note, seller and buyer, delivery date and period, VAT categories and exemption reasons, VAT currency and exchange rates, forward-billed costs, payment instructions, attachments at invoice and line level.",
  ],
  scopes: {
    global: {
      schema: InvoiceState,
      initialValue: {
        kind: "INVOICE",
        direction: "OUTGOING",
        status: "DRAFT",
        number: null,
        subject: null,
        issuedAt: null,
        dueAt: null,
        deliveredAt: null,
        period: null,
        currency: "EUR",
        vatCurrency: null,
        exchangeRates: [],
        seller: {
          name: null,
          contactId: null,
          vatId: null,
          registrationId: null,
          registrationScheme: null,
          endpointId: null,
          endpointScheme: null,
          email: null,
          phone: null,
          street: null,
          additionalStreet: null,
          postalCode: null,
          city: null,
          region: null,
          country: null,
        },
        buyer: {
          name: null,
          contactId: null,
          vatId: null,
          registrationId: null,
          registrationScheme: null,
          endpointId: null,
          endpointScheme: null,
          email: null,
          phone: null,
          street: null,
          additionalStreet: null,
          postalCode: null,
          city: null,
          region: null,
          country: null,
        },
        references: {
          buyerReference: null,
          orderReference: null,
          contractReference: null,
          projectReference: null,
        },
        precedingInvoices: [],
        lines: [],
        vatReasons: [],
        paymentInstructions: {
          meansCode: null,
          meansText: null,
          account: null,
          accountName: null,
          bic: null,
          remittance: null,
        },
        paymentTerms: null,
        roundingAmount: null,
        notes: null,
        attachments: [],
        payments: [],
        voidReason: null,
      },
    },
  },
});
