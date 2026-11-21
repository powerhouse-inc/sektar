/**
 * Error classes of version 1 of Trip that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "DuplicateItemIdError"
  | "ItemNotFoundError"
  | "InvalidDatesError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class DuplicateItemIdError extends Error implements ReducerError {
  errorCode = "DuplicateItemIdError" as ErrorCode;
  constructor(message = "DuplicateItemIdError") {
    super(message);
  }
}

export class ItemNotFoundError extends Error implements ReducerError {
  errorCode = "ItemNotFoundError" as ErrorCode;
  constructor(message = "ItemNotFoundError") {
    super(message);
  }
}

export class InvalidDatesError extends Error implements ReducerError {
  errorCode = "InvalidDatesError" as ErrorCode;
  constructor(message = "InvalidDatesError") {
    super(message);
  }
}
