/**
 * Error classes of version 1 of OriginalSourceQueue that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "ProceedNotInProgressError"
  | "ProceedStaleError"
  | "ProceedWithErrorNotInProgressError"
  | "ProceedWithErrorIdTakenError"
  | "ProceedWithErrorStaleError"
  | "AddCollectionValueNotInProgressError"
  | "AddCollectionValueCollectionNotFoundError"
  | "AddCollectionValueEmptyError"
  | "ClearCollectionNotInProgressError"
  | "ClearCollectionCollectionNotFoundError"
  | "CreateDateTimeCursorNotDraftError"
  | "DateTimeCursorIdTakenError"
  | "DateTimeCursorDeltaNotPositiveError"
  | "DateTimeCursorEmptySpanError"
  | "CreateNumberCursorNotDraftError"
  | "NumberCursorIdTakenError"
  | "NumberCursorStepNotPositiveError"
  | "CreateCollectionCursorNotDraftError"
  | "CollectionCursorIdTakenError"
  | "CollectionCursorCollectionNotFoundError"
  | "ReorderCursorsNotDraftError"
  | "CursorOrderMismatchError"
  | "SetCursorNameNotDraftError"
  | "SetCursorNameCursorNotFoundError"
  | "CreateCollectionNotDraftError"
  | "CollectionIdTakenError"
  | "ReportErrorNotInProgressError"
  | "ReportErrorIdTakenError"
  | "StartNotDraftError"
  | "StartWithoutCursorsError"
  | "PauseNotInProgressError"
  | "UnpauseNotPausedError"
  | "ResetAlreadyDraftError"
  | "TerminateAlreadyFinishedError"
  | "UpdateMemoryFinishedError"
  | "UpdateMemoryKeyEmptyError"
  | "SetCursorDescriptionCursorNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class ProceedNotInProgressError extends Error implements ReducerError {
  errorCode = "ProceedNotInProgressError" as ErrorCode;
  constructor(message = "ProceedNotInProgressError") {
    super(message);
  }
}

export class ProceedStaleError extends Error implements ReducerError {
  errorCode = "ProceedStaleError" as ErrorCode;
  constructor(message = "ProceedStaleError") {
    super(message);
  }
}

export class ProceedWithErrorNotInProgressError
  extends Error
  implements ReducerError
{
  errorCode = "ProceedWithErrorNotInProgressError" as ErrorCode;
  constructor(message = "ProceedWithErrorNotInProgressError") {
    super(message);
  }
}

export class ProceedWithErrorIdTakenError
  extends Error
  implements ReducerError
{
  errorCode = "ProceedWithErrorIdTakenError" as ErrorCode;
  constructor(message = "ProceedWithErrorIdTakenError") {
    super(message);
  }
}

export class ProceedWithErrorStaleError extends Error implements ReducerError {
  errorCode = "ProceedWithErrorStaleError" as ErrorCode;
  constructor(message = "ProceedWithErrorStaleError") {
    super(message);
  }
}

export class AddCollectionValueNotInProgressError
  extends Error
  implements ReducerError
{
  errorCode = "AddCollectionValueNotInProgressError" as ErrorCode;
  constructor(message = "AddCollectionValueNotInProgressError") {
    super(message);
  }
}

export class AddCollectionValueCollectionNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "AddCollectionValueCollectionNotFoundError" as ErrorCode;
  constructor(message = "AddCollectionValueCollectionNotFoundError") {
    super(message);
  }
}

export class AddCollectionValueEmptyError
  extends Error
  implements ReducerError
{
  errorCode = "AddCollectionValueEmptyError" as ErrorCode;
  constructor(message = "AddCollectionValueEmptyError") {
    super(message);
  }
}

export class ClearCollectionNotInProgressError
  extends Error
  implements ReducerError
{
  errorCode = "ClearCollectionNotInProgressError" as ErrorCode;
  constructor(message = "ClearCollectionNotInProgressError") {
    super(message);
  }
}

export class ClearCollectionCollectionNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "ClearCollectionCollectionNotFoundError" as ErrorCode;
  constructor(message = "ClearCollectionCollectionNotFoundError") {
    super(message);
  }
}

export class CreateDateTimeCursorNotDraftError
  extends Error
  implements ReducerError
{
  errorCode = "CreateDateTimeCursorNotDraftError" as ErrorCode;
  constructor(message = "CreateDateTimeCursorNotDraftError") {
    super(message);
  }
}

export class DateTimeCursorIdTakenError extends Error implements ReducerError {
  errorCode = "DateTimeCursorIdTakenError" as ErrorCode;
  constructor(message = "DateTimeCursorIdTakenError") {
    super(message);
  }
}

export class DateTimeCursorDeltaNotPositiveError
  extends Error
  implements ReducerError
{
  errorCode = "DateTimeCursorDeltaNotPositiveError" as ErrorCode;
  constructor(message = "DateTimeCursorDeltaNotPositiveError") {
    super(message);
  }
}

export class DateTimeCursorEmptySpanError
  extends Error
  implements ReducerError
{
  errorCode = "DateTimeCursorEmptySpanError" as ErrorCode;
  constructor(message = "DateTimeCursorEmptySpanError") {
    super(message);
  }
}

export class CreateNumberCursorNotDraftError
  extends Error
  implements ReducerError
{
  errorCode = "CreateNumberCursorNotDraftError" as ErrorCode;
  constructor(message = "CreateNumberCursorNotDraftError") {
    super(message);
  }
}

export class NumberCursorIdTakenError extends Error implements ReducerError {
  errorCode = "NumberCursorIdTakenError" as ErrorCode;
  constructor(message = "NumberCursorIdTakenError") {
    super(message);
  }
}

export class NumberCursorStepNotPositiveError
  extends Error
  implements ReducerError
{
  errorCode = "NumberCursorStepNotPositiveError" as ErrorCode;
  constructor(message = "NumberCursorStepNotPositiveError") {
    super(message);
  }
}

export class CreateCollectionCursorNotDraftError
  extends Error
  implements ReducerError
{
  errorCode = "CreateCollectionCursorNotDraftError" as ErrorCode;
  constructor(message = "CreateCollectionCursorNotDraftError") {
    super(message);
  }
}

export class CollectionCursorIdTakenError
  extends Error
  implements ReducerError
{
  errorCode = "CollectionCursorIdTakenError" as ErrorCode;
  constructor(message = "CollectionCursorIdTakenError") {
    super(message);
  }
}

export class CollectionCursorCollectionNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "CollectionCursorCollectionNotFoundError" as ErrorCode;
  constructor(message = "CollectionCursorCollectionNotFoundError") {
    super(message);
  }
}

export class ReorderCursorsNotDraftError extends Error implements ReducerError {
  errorCode = "ReorderCursorsNotDraftError" as ErrorCode;
  constructor(message = "ReorderCursorsNotDraftError") {
    super(message);
  }
}

export class CursorOrderMismatchError extends Error implements ReducerError {
  errorCode = "CursorOrderMismatchError" as ErrorCode;
  constructor(message = "CursorOrderMismatchError") {
    super(message);
  }
}

export class SetCursorNameNotDraftError extends Error implements ReducerError {
  errorCode = "SetCursorNameNotDraftError" as ErrorCode;
  constructor(message = "SetCursorNameNotDraftError") {
    super(message);
  }
}

export class SetCursorNameCursorNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "SetCursorNameCursorNotFoundError" as ErrorCode;
  constructor(message = "SetCursorNameCursorNotFoundError") {
    super(message);
  }
}

export class CreateCollectionNotDraftError
  extends Error
  implements ReducerError
{
  errorCode = "CreateCollectionNotDraftError" as ErrorCode;
  constructor(message = "CreateCollectionNotDraftError") {
    super(message);
  }
}

export class CollectionIdTakenError extends Error implements ReducerError {
  errorCode = "CollectionIdTakenError" as ErrorCode;
  constructor(message = "CollectionIdTakenError") {
    super(message);
  }
}

export class ReportErrorNotInProgressError
  extends Error
  implements ReducerError
{
  errorCode = "ReportErrorNotInProgressError" as ErrorCode;
  constructor(message = "ReportErrorNotInProgressError") {
    super(message);
  }
}

export class ReportErrorIdTakenError extends Error implements ReducerError {
  errorCode = "ReportErrorIdTakenError" as ErrorCode;
  constructor(message = "ReportErrorIdTakenError") {
    super(message);
  }
}

export class StartNotDraftError extends Error implements ReducerError {
  errorCode = "StartNotDraftError" as ErrorCode;
  constructor(message = "StartNotDraftError") {
    super(message);
  }
}

export class StartWithoutCursorsError extends Error implements ReducerError {
  errorCode = "StartWithoutCursorsError" as ErrorCode;
  constructor(message = "StartWithoutCursorsError") {
    super(message);
  }
}

export class PauseNotInProgressError extends Error implements ReducerError {
  errorCode = "PauseNotInProgressError" as ErrorCode;
  constructor(message = "PauseNotInProgressError") {
    super(message);
  }
}

export class UnpauseNotPausedError extends Error implements ReducerError {
  errorCode = "UnpauseNotPausedError" as ErrorCode;
  constructor(message = "UnpauseNotPausedError") {
    super(message);
  }
}

export class ResetAlreadyDraftError extends Error implements ReducerError {
  errorCode = "ResetAlreadyDraftError" as ErrorCode;
  constructor(message = "ResetAlreadyDraftError") {
    super(message);
  }
}

export class TerminateAlreadyFinishedError
  extends Error
  implements ReducerError
{
  errorCode = "TerminateAlreadyFinishedError" as ErrorCode;
  constructor(message = "TerminateAlreadyFinishedError") {
    super(message);
  }
}

export class UpdateMemoryFinishedError extends Error implements ReducerError {
  errorCode = "UpdateMemoryFinishedError" as ErrorCode;
  constructor(message = "UpdateMemoryFinishedError") {
    super(message);
  }
}

export class UpdateMemoryKeyEmptyError extends Error implements ReducerError {
  errorCode = "UpdateMemoryKeyEmptyError" as ErrorCode;
  constructor(message = "UpdateMemoryKeyEmptyError") {
    super(message);
  }
}

export class SetCursorDescriptionCursorNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "SetCursorDescriptionCursorNotFoundError" as ErrorCode;
  constructor(message = "SetCursorDescriptionCursorNotFoundError") {
    super(message);
  }
}
