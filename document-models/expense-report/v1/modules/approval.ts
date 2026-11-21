/**
 * The Expense Report approval operations of version 1: their inputs,
 * errors and reducers. Migrated from the schema-first reducers by ph migrate.
 */
import { ph } from "document-model";
import { expenseReportModel } from "../definition.js";
import {
  NoItemsError,
  ReportLockedError,
  ReportNotApprovedError,
  ReportNotSubmittedError,
} from "../errors.js";

export const SubmitReportInput = ph.input("SubmitReportInput", {
  fields: { submittedAt: ph.DateTime({ required: true }) },
});

export const ApproveReportInput = ph.input("ApproveReportInput", {
  fields: {
    decidedAt: ph.DateTime({ required: true }),
    decidedBy: ph.String({ required: true }),
    note: ph.String(),
  },
});

export const RejectReportInput = ph.input("RejectReportInput", {
  fields: {
    decidedAt: ph.DateTime({ required: true }),
    decidedBy: ph.String({ required: true }),
    note: ph.String({ required: true }),
  },
});

export const ReimburseReportInput = ph.input("ReimburseReportInput", {
  fields: {
    reimbursedAt: ph.DateTime({ required: true }),
    transactionId: ph.String(),
  },
});

export const expenseReportApproval = expenseReportModel.module("approval", {
  description: "Submit, decide, reimburse",
  operations: (scopes) => ({
    submitReport: scopes.global({
      input: SubmitReportInput,
      errors: {
        ReportLockedError: {
          code: "REPORT_LOCKED",
          description: "The report is already submitted",
        },
        NoItemsError: {
          code: "NO_ITEMS",
          description: "The report has no items",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "DRAFT" && state.status !== "REJECTED")
          throw new ReportLockedError("The report is already submitted");
        if (state.items.length === 0)
          throw new NoItemsError("Add at least one expense before submitting");
        state.status = "SUBMITTED";
        state.submittedAt = action.input.submittedAt;
        state.decidedAt = null;
        state.decidedBy = null;
        state.decisionNote = null;
      },
    }),
    approveReport: scopes.global({
      input: ApproveReportInput,
      errors: {
        ReportNotSubmittedError: {
          code: "REPORT_NOT_SUBMITTED",
          description: "The report is not awaiting a decision",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "SUBMITTED")
          throw new ReportNotSubmittedError(
            "Only a submitted report can be approved",
          );
        state.status = "APPROVED";
        state.decidedAt = action.input.decidedAt;
        state.decidedBy = action.input.decidedBy;
        state.decisionNote = action.input.note || null;
      },
    }),
    rejectReport: scopes.global({
      input: RejectReportInput,
      errors: {
        ReportNotSubmittedError: {
          code: "REPORT_NOT_SUBMITTED",
          description: "The report is not awaiting a decision",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "SUBMITTED")
          throw new ReportNotSubmittedError(
            "Only a submitted report can be rejected",
          );
        state.status = "REJECTED";
        state.decidedAt = action.input.decidedAt;
        state.decidedBy = action.input.decidedBy;
        state.decisionNote = action.input.note;
      },
    }),
    reimburseReport: scopes.global({
      input: ReimburseReportInput,
      errors: {
        ReportNotApprovedError: {
          code: "REPORT_NOT_APPROVED",
          description: "The report is not approved",
        },
      },
      reduce(state, _input, { action }) {
        if (state.status !== "APPROVED")
          throw new ReportNotApprovedError(
            "Only an approved report can be reimbursed",
          );
        state.status = "REIMBURSED";
        state.reimbursedAt = action.input.reimbursedAt;
        state.reimbursementTransactionId = action.input.transactionId || null;
      },
    }),
  }),
});
