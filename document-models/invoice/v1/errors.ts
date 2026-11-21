/**
 * Error classes of version 1 of Invoice that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "InvoiceClosedError"
  | "InvoiceIssuedError"
  | "InvoiceNotDraftError"
  | "NoLinesError"
  | "InvoiceNotOpenError"
  | "InvalidPaymentError"
  | "InvoicePaidError"
  | "InvoiceVoidError"
  | "InvalidLineError"
  | "LineNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvoiceClosedError extends Error implements ReducerError {
  errorCode = "InvoiceClosedError" as ErrorCode;
  constructor(message = "InvoiceClosedError") {
    super(message);
  }
}

export class InvoiceIssuedError extends Error implements ReducerError {
  errorCode = "InvoiceIssuedError" as ErrorCode;
  constructor(message = "InvoiceIssuedError") {
    super(message);
  }
}

export class InvoiceNotDraftError extends Error implements ReducerError {
  errorCode = "InvoiceNotDraftError" as ErrorCode;
  constructor(message = "InvoiceNotDraftError") {
    super(message);
  }
}

export class NoLinesError extends Error implements ReducerError {
  errorCode = "NoLinesError" as ErrorCode;
  constructor(message = "NoLinesError") {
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

export class InvoicePaidError extends Error implements ReducerError {
  errorCode = "InvoicePaidError" as ErrorCode;
  constructor(message = "InvoicePaidError") {
    super(message);
  }
}

export class InvoiceVoidError extends Error implements ReducerError {
  errorCode = "InvoiceVoidError" as ErrorCode;
  constructor(message = "InvoiceVoidError") {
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
