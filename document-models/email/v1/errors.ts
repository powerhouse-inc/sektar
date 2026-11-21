/**
 * Error classes of version 1 of Email that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "InvalidFileNameError"
  | "DuplicateAttachmentError"
  | "AttachmentNotFoundError"
  | "InvalidExternalIdError"
  | "ExternalIdMismatchError"
  | "AlreadyArchivedError"
  | "NotArchivedError"
  | "InvalidLabelError"
  | "LabelNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvalidFileNameError extends Error implements ReducerError {
  errorCode = "InvalidFileNameError" as ErrorCode;
  constructor(message = "InvalidFileNameError") {
    super(message);
  }
}

export class DuplicateAttachmentError extends Error implements ReducerError {
  errorCode = "DuplicateAttachmentError" as ErrorCode;
  constructor(message = "DuplicateAttachmentError") {
    super(message);
  }
}

export class AttachmentNotFoundError extends Error implements ReducerError {
  errorCode = "AttachmentNotFoundError" as ErrorCode;
  constructor(message = "AttachmentNotFoundError") {
    super(message);
  }
}

export class InvalidExternalIdError extends Error implements ReducerError {
  errorCode = "InvalidExternalIdError" as ErrorCode;
  constructor(message = "InvalidExternalIdError") {
    super(message);
  }
}

export class ExternalIdMismatchError extends Error implements ReducerError {
  errorCode = "ExternalIdMismatchError" as ErrorCode;
  constructor(message = "ExternalIdMismatchError") {
    super(message);
  }
}

export class AlreadyArchivedError extends Error implements ReducerError {
  errorCode = "AlreadyArchivedError" as ErrorCode;
  constructor(message = "AlreadyArchivedError") {
    super(message);
  }
}

export class NotArchivedError extends Error implements ReducerError {
  errorCode = "NotArchivedError" as ErrorCode;
  constructor(message = "NotArchivedError") {
    super(message);
  }
}

export class InvalidLabelError extends Error implements ReducerError {
  errorCode = "InvalidLabelError" as ErrorCode;
  constructor(message = "InvalidLabelError") {
    super(message);
  }
}

export class LabelNotFoundError extends Error implements ReducerError {
  errorCode = "LabelNotFoundError" as ErrorCode;
  constructor(message = "LabelNotFoundError") {
    super(message);
  }
}
