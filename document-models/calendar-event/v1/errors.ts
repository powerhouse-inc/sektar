/**
 * Error classes of version 1 of Calendar Event that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode = "OtherEventError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class OtherEventError extends Error implements ReducerError {
  errorCode = "OtherEventError" as ErrorCode;
  constructor(message = "OtherEventError") {
    super(message);
  }
}
