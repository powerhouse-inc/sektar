/**
 * Error classes of version 1 of OriginalSourceCollection that code outside
 * the reducers declaring them throws or imports, kept from the schema-first
 * code. A reducer throws the classes its operation's context passes in errors.
 */
export type ErrorCode =
  | "CaptureIntoDiscardedCollectionError"
  | "CaptureUnnamespacedIdentifierError"
  | "CaptureSourceIdTakenError"
  | "AttachSourceNotFoundError"
  | "AttachRefAlreadyPresentError"
  | "DetachSourceNotFoundError"
  | "DetachRefNotFoundError"
  | "ReferenceSourceNotFoundError"
  | "SetSourceTitleNotFoundError"
  | "TagSourceNotFoundError"
  | "UntagSourceNotFoundError"
  | "SetSourceStatusNotFoundError"
  | "CannotRestatusMergedSourceError"
  | "DiscardSourceNotFoundError"
  | "CollectionAlreadyDiscardedError"
  | "CollectionNotDiscardedError"
  | "AddAliasSourceNotFoundError"
  | "AddAliasUnnamespacedError"
  | "AliasAlreadyClaimedError"
  | "RemoveAliasSourceNotFoundError"
  | "CannotRemoveCanonicalIdentifierError"
  | "AliasNotFoundError"
  | "MergeKeepNotFoundError"
  | "MergeSourceNotFoundError"
  | "CannotMergeSourceIntoItselfError"
  | "MergeAlreadyMergedError"
  | "SplitSourceNotFoundError"
  | "SourceNotMergedError"
  | "TaskIdTakenError"
  | "TaskSourceNotFoundError"
  | "SetTaskStatusNotFoundError"
  | "AssignTaskNotFoundError"
  | "SetTaskDescriptionNotFoundError";

export interface ReducerError {
  errorCode: ErrorCode;
}

export class CaptureIntoDiscardedCollectionError
  extends Error
  implements ReducerError
{
  errorCode = "CaptureIntoDiscardedCollectionError" as ErrorCode;
  constructor(message = "CaptureIntoDiscardedCollectionError") {
    super(message);
  }
}

export class CaptureUnnamespacedIdentifierError
  extends Error
  implements ReducerError
{
  errorCode = "CaptureUnnamespacedIdentifierError" as ErrorCode;
  constructor(message = "CaptureUnnamespacedIdentifierError") {
    super(message);
  }
}

export class CaptureSourceIdTakenError extends Error implements ReducerError {
  errorCode = "CaptureSourceIdTakenError" as ErrorCode;
  constructor(message = "CaptureSourceIdTakenError") {
    super(message);
  }
}

export class AttachSourceNotFoundError extends Error implements ReducerError {
  errorCode = "AttachSourceNotFoundError" as ErrorCode;
  constructor(message = "AttachSourceNotFoundError") {
    super(message);
  }
}

export class AttachRefAlreadyPresentError
  extends Error
  implements ReducerError
{
  errorCode = "AttachRefAlreadyPresentError" as ErrorCode;
  constructor(message = "AttachRefAlreadyPresentError") {
    super(message);
  }
}

export class DetachSourceNotFoundError extends Error implements ReducerError {
  errorCode = "DetachSourceNotFoundError" as ErrorCode;
  constructor(message = "DetachSourceNotFoundError") {
    super(message);
  }
}

export class DetachRefNotFoundError extends Error implements ReducerError {
  errorCode = "DetachRefNotFoundError" as ErrorCode;
  constructor(message = "DetachRefNotFoundError") {
    super(message);
  }
}

export class ReferenceSourceNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "ReferenceSourceNotFoundError" as ErrorCode;
  constructor(message = "ReferenceSourceNotFoundError") {
    super(message);
  }
}

export class SetSourceTitleNotFoundError extends Error implements ReducerError {
  errorCode = "SetSourceTitleNotFoundError" as ErrorCode;
  constructor(message = "SetSourceTitleNotFoundError") {
    super(message);
  }
}

export class TagSourceNotFoundError extends Error implements ReducerError {
  errorCode = "TagSourceNotFoundError" as ErrorCode;
  constructor(message = "TagSourceNotFoundError") {
    super(message);
  }
}

export class UntagSourceNotFoundError extends Error implements ReducerError {
  errorCode = "UntagSourceNotFoundError" as ErrorCode;
  constructor(message = "UntagSourceNotFoundError") {
    super(message);
  }
}

export class SetSourceStatusNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "SetSourceStatusNotFoundError" as ErrorCode;
  constructor(message = "SetSourceStatusNotFoundError") {
    super(message);
  }
}

export class CannotRestatusMergedSourceError
  extends Error
  implements ReducerError
{
  errorCode = "CannotRestatusMergedSourceError" as ErrorCode;
  constructor(message = "CannotRestatusMergedSourceError") {
    super(message);
  }
}

export class DiscardSourceNotFoundError extends Error implements ReducerError {
  errorCode = "DiscardSourceNotFoundError" as ErrorCode;
  constructor(message = "DiscardSourceNotFoundError") {
    super(message);
  }
}

export class CollectionAlreadyDiscardedError
  extends Error
  implements ReducerError
{
  errorCode = "CollectionAlreadyDiscardedError" as ErrorCode;
  constructor(message = "CollectionAlreadyDiscardedError") {
    super(message);
  }
}

export class CollectionNotDiscardedError extends Error implements ReducerError {
  errorCode = "CollectionNotDiscardedError" as ErrorCode;
  constructor(message = "CollectionNotDiscardedError") {
    super(message);
  }
}

export class AddAliasSourceNotFoundError extends Error implements ReducerError {
  errorCode = "AddAliasSourceNotFoundError" as ErrorCode;
  constructor(message = "AddAliasSourceNotFoundError") {
    super(message);
  }
}

export class AddAliasUnnamespacedError extends Error implements ReducerError {
  errorCode = "AddAliasUnnamespacedError" as ErrorCode;
  constructor(message = "AddAliasUnnamespacedError") {
    super(message);
  }
}

export class AliasAlreadyClaimedError extends Error implements ReducerError {
  errorCode = "AliasAlreadyClaimedError" as ErrorCode;
  constructor(message = "AliasAlreadyClaimedError") {
    super(message);
  }
}

export class RemoveAliasSourceNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "RemoveAliasSourceNotFoundError" as ErrorCode;
  constructor(message = "RemoveAliasSourceNotFoundError") {
    super(message);
  }
}

export class CannotRemoveCanonicalIdentifierError
  extends Error
  implements ReducerError
{
  errorCode = "CannotRemoveCanonicalIdentifierError" as ErrorCode;
  constructor(message = "CannotRemoveCanonicalIdentifierError") {
    super(message);
  }
}

export class AliasNotFoundError extends Error implements ReducerError {
  errorCode = "AliasNotFoundError" as ErrorCode;
  constructor(message = "AliasNotFoundError") {
    super(message);
  }
}

export class MergeKeepNotFoundError extends Error implements ReducerError {
  errorCode = "MergeKeepNotFoundError" as ErrorCode;
  constructor(message = "MergeKeepNotFoundError") {
    super(message);
  }
}

export class MergeSourceNotFoundError extends Error implements ReducerError {
  errorCode = "MergeSourceNotFoundError" as ErrorCode;
  constructor(message = "MergeSourceNotFoundError") {
    super(message);
  }
}

export class CannotMergeSourceIntoItselfError
  extends Error
  implements ReducerError
{
  errorCode = "CannotMergeSourceIntoItselfError" as ErrorCode;
  constructor(message = "CannotMergeSourceIntoItselfError") {
    super(message);
  }
}

export class MergeAlreadyMergedError extends Error implements ReducerError {
  errorCode = "MergeAlreadyMergedError" as ErrorCode;
  constructor(message = "MergeAlreadyMergedError") {
    super(message);
  }
}

export class SplitSourceNotFoundError extends Error implements ReducerError {
  errorCode = "SplitSourceNotFoundError" as ErrorCode;
  constructor(message = "SplitSourceNotFoundError") {
    super(message);
  }
}

export class SourceNotMergedError extends Error implements ReducerError {
  errorCode = "SourceNotMergedError" as ErrorCode;
  constructor(message = "SourceNotMergedError") {
    super(message);
  }
}

export class TaskIdTakenError extends Error implements ReducerError {
  errorCode = "TaskIdTakenError" as ErrorCode;
  constructor(message = "TaskIdTakenError") {
    super(message);
  }
}

export class TaskSourceNotFoundError extends Error implements ReducerError {
  errorCode = "TaskSourceNotFoundError" as ErrorCode;
  constructor(message = "TaskSourceNotFoundError") {
    super(message);
  }
}

export class SetTaskStatusNotFoundError extends Error implements ReducerError {
  errorCode = "SetTaskStatusNotFoundError" as ErrorCode;
  constructor(message = "SetTaskStatusNotFoundError") {
    super(message);
  }
}

export class AssignTaskNotFoundError extends Error implements ReducerError {
  errorCode = "AssignTaskNotFoundError" as ErrorCode;
  constructor(message = "AssignTaskNotFoundError") {
    super(message);
  }
}

export class SetTaskDescriptionNotFoundError
  extends Error
  implements ReducerError
{
  errorCode = "SetTaskDescriptionNotFoundError" as ErrorCode;
  constructor(message = "SetTaskDescriptionNotFoundError") {
    super(message);
  }
}
