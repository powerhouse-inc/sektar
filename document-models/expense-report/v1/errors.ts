/**
 * Error classes of version 1 of Expense Report that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "ReportLockedError"
  | "NoItemsError"
  | "ReportNotSubmittedError"
  | "ReportNotApprovedError"
  | "InvalidAmountError"
  | "ItemNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class ReportLockedError extends Error implements ReducerError {
  errorCode = "ReportLockedError" as ErrorCode;
  constructor(message = "ReportLockedError") {
    super(message);
  }
}

export class NoItemsError extends Error implements ReducerError {
  errorCode = "NoItemsError" as ErrorCode;
  constructor(message = "NoItemsError") {
    super(message);
  }
}

export class ReportNotSubmittedError extends Error implements ReducerError {
  errorCode = "ReportNotSubmittedError" as ErrorCode;
  constructor(message = "ReportNotSubmittedError") {
    super(message);
  }
}

export class ReportNotApprovedError extends Error implements ReducerError {
  errorCode = "ReportNotApprovedError" as ErrorCode;
  constructor(message = "ReportNotApprovedError") {
    super(message);
  }
}

export class InvalidAmountError extends Error implements ReducerError {
  errorCode = "InvalidAmountError" as ErrorCode;
  constructor(message = "InvalidAmountError") {
    super(message);
  }
}

export class ItemNotFoundError extends Error implements ReducerError {
  errorCode = "ItemNotFoundError" as ErrorCode;
  constructor(message = "ItemNotFoundError") {
    super(message);
  }
}
