/**
 * The OriginalSourceCollection tasks operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import {
  originalSourceCollectionModel,
  ProcessingTaskStatus,
} from "../definition.js";
import {
  AssignTaskNotFoundError,
  SetTaskDescriptionNotFoundError,
  SetTaskStatusNotFoundError,
  TaskIdTakenError,
  TaskSourceNotFoundError,
} from "../errors.js";

import { recalculate } from "../derived.js";

export const CreateTaskInput = ph.input("CreateTaskInput", {
  fields: {
    id: ph.OID({ required: true }),
    description: ph.String(),
    owner: ph.String(),
    source: ph.OID(),
    status: ph.ref(ProcessingTaskStatus),
    createdAt: ph.DateTime({ required: true }),
  },
});

export const SetTaskStatusInput = ph.input("SetTaskStatusInput", {
  fields: {
    task: ph.OID({ required: true }),
    status: ph.ref(ProcessingTaskStatus, { required: true }),
  },
});

export const AssignTaskInput = ph.input("AssignTaskInput", {
  fields: { task: ph.OID({ required: true }), owner: ph.String() },
});

export const SetTaskDescriptionInput = ph.input("SetTaskDescriptionInput", {
  fields: { task: ph.OID({ required: true }), description: ph.String() },
});

export const originalSourceCollectionTasks =
  originalSourceCollectionModel.module("tasks", {
    description:
      "Work a person still has to do about a source, or about the batch.",
    operations: (scopes) => ({
      createTask: scopes.global({
        description:
          "Raise work for a person. Attach it to a source, or leave it about the batch.",
        input: CreateTaskInput,
        errors: {
          TaskIdTakenError: {
            code: "TASK_ID_TAKEN",
            description: "A task with that id already exists.",
          },
          TaskSourceNotFoundError: {
            code: "TASK_SOURCE_NOT_FOUND",
            description:
              "The task points at a source that does not exist. Leave it out to raise a task about the whole batch.",
          },
        },
        reduce(state, _input, { action }) {
          if (state.tasks.some((task) => task.id === action.input.id)) {
            throw new TaskIdTakenError(
              `A task with id ${action.input.id} already exists.`,
            );
          }
          const source = action.input.source ?? null;
          if (source && !state.sources.some((s) => s.id === source)) {
            throw new TaskSourceNotFoundError(
              `This task points at source ${source}, which does not exist. Leave it out to raise a task about the whole batch.`,
            );
          }

          state.tasks.push({
            id: action.input.id,
            status: action.input.status ?? "TODO",
            owner: action.input.owner ?? null,
            description: action.input.description ?? null,
            source,
            createdAt: action.input.createdAt,
          });
          recalculate(state);
        },
      }),
      setTaskStatus: scopes.global({
        description:
          "Move a task along, or cancel it. There is no delete: a cancelled task records that someone decided not to do it.",
        input: SetTaskStatusInput,
        errors: {
          SetTaskStatusNotFoundError: {
            code: "SET_TASK_STATUS_NOT_FOUND",
            description: "There is no task with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const task = state.tasks.find((t) => t.id === action.input.task);
          if (!task) {
            throw new SetTaskStatusNotFoundError(
              `There is no task ${action.input.task}.`,
            );
          }
          task.status = action.input.status;
          recalculate(state);
        },
      }),
      assignTask: scopes.global({
        description: "Give a task an owner, or take one away.",
        input: AssignTaskInput,
        errors: {
          AssignTaskNotFoundError: {
            code: "ASSIGN_TASK_NOT_FOUND",
            description: "There is no task with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const task = state.tasks.find((t) => t.id === action.input.task);
          if (!task) {
            throw new AssignTaskNotFoundError(
              `There is no task ${action.input.task}.`,
            );
          }
          // Clearing an owner is a legitimate act, not a missing argument.
          task.owner = action.input.owner ?? null;
        },
      }),
      setTaskDescription: scopes.global({
        description: "Say what the task actually is.",
        input: SetTaskDescriptionInput,
        errors: {
          SetTaskDescriptionNotFoundError: {
            code: "SET_TASK_DESCRIPTION_NOT_FOUND",
            description: "There is no task with that id.",
          },
        },
        reduce(state, _input, { action }) {
          const task = state.tasks.find((t) => t.id === action.input.task);
          if (!task) {
            throw new SetTaskDescriptionNotFoundError(
              `There is no task ${action.input.task}.`,
            );
          }
          task.description = action.input.description ?? null;
        },
      }),
    }),
  });
