/**
 * Error classes of version 1 of Contact that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "StatusUnchangedError"
  | "PersonNotFoundError"
  | "InvalidTermsError"
  | "InvalidTagError"
  | "DuplicateTagError"
  | "TagNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class StatusUnchangedError extends Error implements ReducerError {
  errorCode = "StatusUnchangedError" as ErrorCode;
  constructor(message = "StatusUnchangedError") {
    super(message);
  }
}

export class PersonNotFoundError extends Error implements ReducerError {
  errorCode = "PersonNotFoundError" as ErrorCode;
  constructor(message = "PersonNotFoundError") {
    super(message);
  }
}

export class InvalidTermsError extends Error implements ReducerError {
  errorCode = "InvalidTermsError" as ErrorCode;
  constructor(message = "InvalidTermsError") {
    super(message);
  }
}

export class InvalidTagError extends Error implements ReducerError {
  errorCode = "InvalidTagError" as ErrorCode;
  constructor(message = "InvalidTagError") {
    super(message);
  }
}

export class DuplicateTagError extends Error implements ReducerError {
  errorCode = "DuplicateTagError" as ErrorCode;
  constructor(message = "DuplicateTagError") {
    super(message);
  }
}

export class TagNotFoundError extends Error implements ReducerError {
  errorCode = "TagNotFoundError" as ErrorCode;
  constructor(message = "TagNotFoundError") {
    super(message);
  }
}
