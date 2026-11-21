/**
 * Error classes of version 1 of Folder Sync that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "InvalidLocalPathError"
  | "DuplicateRunIdError"
  | "RunNotFoundError"
  | "RunFinishedError"
  | "InvalidRunStatusError"
  | "DuplicateIssueIdError"
  | "IssueNotFoundError"
  | "PullNotFoundError"
  | "NotConfiguredError"
  | "MappingDisabledError"
  | "FromDiskOffError"
  | "DuplicatePullIdError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class InvalidLocalPathError extends Error implements ReducerError {
  errorCode = "InvalidLocalPathError" as ErrorCode;
  constructor(message = "InvalidLocalPathError") {
    super(message);
  }
}

export class DuplicateRunIdError extends Error implements ReducerError {
  errorCode = "DuplicateRunIdError" as ErrorCode;
  constructor(message = "DuplicateRunIdError") {
    super(message);
  }
}

export class RunNotFoundError extends Error implements ReducerError {
  errorCode = "RunNotFoundError" as ErrorCode;
  constructor(message = "RunNotFoundError") {
    super(message);
  }
}

export class RunFinishedError extends Error implements ReducerError {
  errorCode = "RunFinishedError" as ErrorCode;
  constructor(message = "RunFinishedError") {
    super(message);
  }
}

export class InvalidRunStatusError extends Error implements ReducerError {
  errorCode = "InvalidRunStatusError" as ErrorCode;
  constructor(message = "InvalidRunStatusError") {
    super(message);
  }
}

export class DuplicateIssueIdError extends Error implements ReducerError {
  errorCode = "DuplicateIssueIdError" as ErrorCode;
  constructor(message = "DuplicateIssueIdError") {
    super(message);
  }
}

export class IssueNotFoundError extends Error implements ReducerError {
  errorCode = "IssueNotFoundError" as ErrorCode;
  constructor(message = "IssueNotFoundError") {
    super(message);
  }
}

export class PullNotFoundError extends Error implements ReducerError {
  errorCode = "PullNotFoundError" as ErrorCode;
  constructor(message = "PullNotFoundError") {
    super(message);
  }
}

export class NotConfiguredError extends Error implements ReducerError {
  errorCode = "NotConfiguredError" as ErrorCode;
  constructor(message = "NotConfiguredError") {
    super(message);
  }
}

export class MappingDisabledError extends Error implements ReducerError {
  errorCode = "MappingDisabledError" as ErrorCode;
  constructor(message = "MappingDisabledError") {
    super(message);
  }
}

export class FromDiskOffError extends Error implements ReducerError {
  errorCode = "FromDiskOffError" as ErrorCode;
  constructor(message = "FromDiskOffError") {
    super(message);
  }
}

export class DuplicatePullIdError extends Error implements ReducerError {
  errorCode = "DuplicatePullIdError" as ErrorCode;
  constructor(message = "DuplicatePullIdError") {
    super(message);
  }
}
