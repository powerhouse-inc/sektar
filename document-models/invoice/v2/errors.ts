/**
 * Error classes of version 2 of Invoice that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "AttachmentsClosedError"
  | "AttachmentLineNotFoundError"
  | "InvalidAttachmentError"
  | "AttachmentNotFoundError"
  | "InvoiceNotDraftError"
  | "InvalidCurrencyError"
  | "InvalidRateError"
  | "RateNotFoundError"
  | "InvoiceClosedError"
  | "InvalidPeriodError"
  | "DuplicateReferenceError"
  | "ReferenceNotFoundError"
  | "NoLinesError"
  | "InvalidNumberError"
  | "InvoiceNotOpenError"
  | "InvalidPaymentError"
  | "PaymentNotFoundError"
  | "InvoiceVoidError"
  | "InvoicePaidError"
  | "InvalidLineError"
  | "LineNotFoundError"
  | "InvalidVatReasonError"
  | "VatReasonNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class AttachmentsClosedError extends Error implements ReducerError {
  errorCode = "AttachmentsClosedError" as ErrorCode;
  constructor(message = "AttachmentsClosedError") {
    super(message);
  }
}

export class AttachmentLineNotFoundError extends Error implements ReducerError {
  errorCode = "AttachmentLineNotFoundError" as ErrorCode;
  constructor(message = "AttachmentLineNotFoundError") {
    super(message);
  }
}

export class InvalidAttachmentError extends Error implements ReducerError {
  errorCode = "InvalidAttachmentError" as ErrorCode;
  constructor(message = "InvalidAttachmentError") {
    super(message);
  }
}

export class AttachmentNotFoundError extends Error implements ReducerError {
  errorCode = "AttachmentNotFoundError" as ErrorCode;
  constructor(message = "AttachmentNotFoundError") {
    super(message);
  }
}

export class InvoiceNotDraftError extends Error implements ReducerError {
  errorCode = "InvoiceNotDraftError" as ErrorCode;
  constructor(message = "InvoiceNotDraftError") {
    super(message);
  }
}

export class InvalidCurrencyError extends Error implements ReducerError {
  errorCode = "InvalidCurrencyError" as ErrorCode;
  constructor(message = "InvalidCurrencyError") {
    super(message);
  }
}

export class InvalidRateError extends Error implements ReducerError {
  errorCode = "InvalidRateError" as ErrorCode;
  constructor(message = "InvalidRateError") {
    super(message);
  }
}

export class RateNotFoundError extends Error implements ReducerError {
  errorCode = "RateNotFoundError" as ErrorCode;
  constructor(message = "RateNotFoundError") {
    super(message);
  }
}

export class InvoiceClosedError extends Error implements ReducerError {
  errorCode = "InvoiceClosedError" as ErrorCode;
  constructor(message = "InvoiceClosedError") {
    super(message);
  }
}

export class InvalidPeriodError extends Error implements ReducerError {
  errorCode = "InvalidPeriodError" as ErrorCode;
  constructor(message = "InvalidPeriodError") {
    super(message);
  }
}

export class DuplicateReferenceError extends Error implements ReducerError {
  errorCode = "DuplicateReferenceError" as ErrorCode;
  constructor(message = "DuplicateReferenceError") {
    super(message);
  }
}

export class ReferenceNotFoundError extends Error implements ReducerError {
  errorCode = "ReferenceNotFoundError" as ErrorCode;
  constructor(message = "ReferenceNotFoundError") {
    super(message);
  }
}

export class NoLinesError extends Error implements ReducerError {
  errorCode = "NoLinesError" as ErrorCode;
  constructor(message = "NoLinesError") {
    super(message);
  }
}

export class InvalidNumberError extends Error implements ReducerError {
  errorCode = "InvalidNumberError" as ErrorCode;
  constructor(message = "InvalidNumberError") {
    super(message);
  }
}

export class InvoiceNotOpenError extends Error implements ReducerError {
  errorCode = "InvoiceNotOpenError" as ErrorCode;
  constructor(message = "InvoiceNotOpenError") {
    super(message);
  }
}

export class InvalidPaymentError extends Error implements ReducerError {
  errorCode = "InvalidPaymentError" as ErrorCode;
  constructor(message = "InvalidPaymentError") {
    super(message);
  }
}

export class PaymentNotFoundError extends Error implements ReducerError {
  errorCode = "PaymentNotFoundError" as ErrorCode;
  constructor(message = "PaymentNotFoundError") {
    super(message);
  }
}

export class InvoiceVoidError extends Error implements ReducerError {
  errorCode = "InvoiceVoidError" as ErrorCode;
  constructor(message = "InvoiceVoidError") {
    super(message);
  }
}

export class InvoicePaidError extends Error implements ReducerError {
  errorCode = "InvoicePaidError" as ErrorCode;
  constructor(message = "InvoicePaidError") {
    super(message);
  }
}

export class InvalidLineError extends Error implements ReducerError {
  errorCode = "InvalidLineError" as ErrorCode;
  constructor(message = "InvalidLineError") {
    super(message);
  }
}

export class LineNotFoundError extends Error implements ReducerError {
  errorCode = "LineNotFoundError" as ErrorCode;
  constructor(message = "LineNotFoundError") {
    super(message);
  }
}

export class InvalidVatReasonError extends Error implements ReducerError {
  errorCode = "InvalidVatReasonError" as ErrorCode;
  constructor(message = "InvalidVatReasonError") {
    super(message);
  }
}

export class VatReasonNotFoundError extends Error implements ReducerError {
  errorCode = "VatReasonNotFoundError" as ErrorCode;
  constructor(message = "VatReasonNotFoundError") {
    super(message);
  }
}
