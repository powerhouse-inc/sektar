/**
 * Error classes of version 1 of File that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "InvalidSourceFileNameError"
  | "InvalidSourceDocumentTypeError"
  | "InvalidPlaceholderError"
  | "PlaceholderTargetError"
  | "NoDiskVersionError"
  | "PreviousVersionIdTakenError"
  | "DuplicateRenditionError"
  | "InvalidRenditionMimeTypeError"
  | "RenditionContentError"
  | "UnknownRenditionError"
  | "InvalidUpdatedMimeTypeError"
  | "RenditionNotFoundError"
  | "InvalidTagLabelError"
  | "DuplicateTagError"
  | "UnknownTagError"
  | "EmptyTagLabelError"
  | "TagLabelTakenError"
  | "TagNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvalidSourceFileNameError extends Error implements ReducerError {
  errorCode = "InvalidSourceFileNameError" as ErrorCode;
  constructor(message = "InvalidSourceFileNameError") {
    super(message);
  }
}

export class InvalidSourceDocumentTypeError
  extends Error
  implements ReducerError
{
  errorCode = "InvalidSourceDocumentTypeError" as ErrorCode;
  constructor(message = "InvalidSourceDocumentTypeError") {
    super(message);
  }
}

export class InvalidPlaceholderError extends Error implements ReducerError {
  errorCode = "InvalidPlaceholderError" as ErrorCode;
  constructor(message = "InvalidPlaceholderError") {
    super(message);
  }
}

export class PlaceholderTargetError extends Error implements ReducerError {
  errorCode = "PlaceholderTargetError" as ErrorCode;
  constructor(message = "PlaceholderTargetError") {
    super(message);
  }
}

export class NoDiskVersionError extends Error implements ReducerError {
  errorCode = "NoDiskVersionError" as ErrorCode;
  constructor(message = "NoDiskVersionError") {
    super(message);
  }
}

export class PreviousVersionIdTakenError extends Error implements ReducerError {
  errorCode = "PreviousVersionIdTakenError" as ErrorCode;
  constructor(message = "PreviousVersionIdTakenError") {
    super(message);
  }
}

export class DuplicateRenditionError extends Error implements ReducerError {
  errorCode = "DuplicateRenditionError" as ErrorCode;
  constructor(message = "DuplicateRenditionError") {
    super(message);
  }
}

export class InvalidRenditionMimeTypeError
  extends Error
  implements ReducerError
{
  errorCode = "InvalidRenditionMimeTypeError" as ErrorCode;
  constructor(message = "InvalidRenditionMimeTypeError") {
    super(message);
  }
}

export class RenditionContentError extends Error implements ReducerError {
  errorCode = "RenditionContentError" as ErrorCode;
  constructor(message = "RenditionContentError") {
    super(message);
  }
}

export class UnknownRenditionError extends Error implements ReducerError {
  errorCode = "UnknownRenditionError" as ErrorCode;
  constructor(message = "UnknownRenditionError") {
    super(message);
  }
}

export class InvalidUpdatedMimeTypeError extends Error implements ReducerError {
  errorCode = "InvalidUpdatedMimeTypeError" as ErrorCode;
  constructor(message = "InvalidUpdatedMimeTypeError") {
    super(message);
  }
}

export class RenditionNotFoundError extends Error implements ReducerError {
  errorCode = "RenditionNotFoundError" as ErrorCode;
  constructor(message = "RenditionNotFoundError") {
    super(message);
  }
}

export class InvalidTagLabelError extends Error implements ReducerError {
  errorCode = "InvalidTagLabelError" as ErrorCode;
  constructor(message = "InvalidTagLabelError") {
    super(message);
  }
}

export class DuplicateTagError extends Error implements ReducerError {
  errorCode = "DuplicateTagError" as ErrorCode;
  constructor(message = "DuplicateTagError") {
    super(message);
  }
}

export class UnknownTagError extends Error implements ReducerError {
  errorCode = "UnknownTagError" as ErrorCode;
  constructor(message = "UnknownTagError") {
    super(message);
  }
}

export class EmptyTagLabelError extends Error implements ReducerError {
  errorCode = "EmptyTagLabelError" as ErrorCode;
  constructor(message = "EmptyTagLabelError") {
    super(message);
  }
}

export class TagLabelTakenError extends Error implements ReducerError {
  errorCode = "TagLabelTakenError" as ErrorCode;
  constructor(message = "TagLabelTakenError") {
    super(message);
  }
}

export class TagNotFoundError extends Error implements ReducerError {
  errorCode = "TagNotFoundError" as ErrorCode;
  constructor(message = "TagNotFoundError") {
    super(message);
  }
}
