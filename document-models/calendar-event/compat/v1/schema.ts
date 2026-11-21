/**
 * Version 1 of the Calendar Event document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use CalendarEventV1 and
 * DocumentOf<typeof CalendarEventV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as calendarEventCaptureInputs from "../../v1/modules/capture.js";

export const calendarEventDocumentType = "sektar/calendar-event";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type CalendarEventState = Mutable<
  SourceOf<typeof declared.CalendarEventState>
>;

export type CalendarEventCalendar = Mutable<
  SourceOf<typeof declared.CalendarEventCalendar>
>;

export type CalendarEventTime = Mutable<
  SourceOf<typeof declared.CalendarEventTime>
>;

export type CalendarEventPerson = Mutable<
  SourceOf<typeof declared.CalendarEventPerson>
>;

export type CalendarEventAttendee = Mutable<
  SourceOf<typeof declared.CalendarEventAttendee>
>;

export type CalendarEventStatus = Mutable<
  SourceOf<typeof declared.CalendarEventStatus>
>;

export type CalendarEventResponse = Mutable<
  SourceOf<typeof declared.CalendarEventResponse>
>;

export type CalendarEventCalendarInput = InputOf<
  typeof calendarEventCaptureInputs.CalendarEventCalendarInput
>;

export type CalendarEventTimeInput = InputOf<
  typeof calendarEventCaptureInputs.CalendarEventTimeInput
>;

export type CalendarEventPersonInput = InputOf<
  typeof calendarEventCaptureInputs.CalendarEventPersonInput
>;

export type CalendarEventAttendeeInput = InputOf<
  typeof calendarEventCaptureInputs.CalendarEventAttendeeInput
>;

export type CaptureEventInput = InputOf<
  typeof calendarEventCaptureInputs.CaptureEventInput
>;

export const CalendarEventDocumentHeaderSchema =
  BaseDocumentHeaderSchema.extend({
    documentType: z.literal(calendarEventDocumentType),
  });

export const CalendarEventPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.CalendarEventState.validator,
});

export const CalendarEventDocumentSchema = z.object({
  header: CalendarEventDocumentHeaderSchema,
  state: CalendarEventPHStateSchema,
  initialState: CalendarEventPHStateSchema,
});

export type Maybe<T> = T | null | undefined;

export type InputMaybe<T> = T | null | undefined;

export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  Address: { input: `${string}:0x${string}`; output: `${string}:0x${string}` };
  Amount: {
    input: { unit?: string; value?: number };
    output: { unit?: string; value?: number };
  };
  Amount_Crypto: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Currency: {
    input: { unit: string; value: string };
    output: { unit: string; value: string };
  };
  Amount_Fiat: {
    input: { unit: string; value: number };
    output: { unit: string; value: number };
  };
  Amount_Money: { input: number; output: number };
  Amount_Percentage: { input: number; output: number };
  Amount_Tokens: { input: number; output: number };
  AttachmentRef: {
    input: `attachment://v${number}:${string}`;
    output: `attachment://v${number}:${string}`;
  };
  Currency: { input: string; output: string };
  Date: { input: string; output: string };
  DateTime: { input: string; output: string };
  EmailAddress: { input: string; output: string };
  EthereumAddress: { input: string; output: string };
  OID: { input: string; output: string };
  OLabel: { input: string; output: string };
  PHID: { input: string; output: string };
  URL: { input: string; output: string };
  Unknown: { input: unknown; output: unknown };
  Upload: { input: File; output: File };
};

export function CalendarEventAttendeeSchema(): z.ZodObject<
  Properties<CalendarEventAttendee>
> {
  return declared.CalendarEventAttendee.validator as unknown as z.ZodObject<
    Properties<CalendarEventAttendee>
  >;
}

export function CalendarEventAttendeeInputSchema(): z.ZodObject<
  Properties<CalendarEventAttendeeInput>
> {
  return calendarEventCaptureInputs.CalendarEventAttendeeInput
    .validator as unknown as z.ZodObject<
    Properties<CalendarEventAttendeeInput>
  >;
}

export function CalendarEventCalendarSchema(): z.ZodObject<
  Properties<CalendarEventCalendar>
> {
  return declared.CalendarEventCalendar.validator as unknown as z.ZodObject<
    Properties<CalendarEventCalendar>
  >;
}

export function CalendarEventCalendarInputSchema(): z.ZodObject<
  Properties<CalendarEventCalendarInput>
> {
  return calendarEventCaptureInputs.CalendarEventCalendarInput
    .validator as unknown as z.ZodObject<
    Properties<CalendarEventCalendarInput>
  >;
}

export function CalendarEventPersonSchema(): z.ZodObject<
  Properties<CalendarEventPerson>
> {
  return declared.CalendarEventPerson.validator as unknown as z.ZodObject<
    Properties<CalendarEventPerson>
  >;
}

export function CalendarEventPersonInputSchema(): z.ZodObject<
  Properties<CalendarEventPersonInput>
> {
  return calendarEventCaptureInputs.CalendarEventPersonInput
    .validator as unknown as z.ZodObject<Properties<CalendarEventPersonInput>>;
}

export function CalendarEventStateSchema(): z.ZodObject<
  Properties<CalendarEventState>
> {
  return declared.CalendarEventState.validator as unknown as z.ZodObject<
    Properties<CalendarEventState>
  >;
}

export function CalendarEventTimeSchema(): z.ZodObject<
  Properties<CalendarEventTime>
> {
  return declared.CalendarEventTime.validator as unknown as z.ZodObject<
    Properties<CalendarEventTime>
  >;
}

export function CalendarEventTimeInputSchema(): z.ZodObject<
  Properties<CalendarEventTimeInput>
> {
  return calendarEventCaptureInputs.CalendarEventTimeInput
    .validator as unknown as z.ZodObject<Properties<CalendarEventTimeInput>>;
}

export function CaptureEventInputSchema(): z.ZodObject<
  Properties<CaptureEventInput>
> {
  return calendarEventCaptureInputs.CaptureEventInput
    .validator as unknown as z.ZodObject<Properties<CaptureEventInput>>;
}

export const CalendarEventResponseSchema = declared.CalendarEventResponse
  .validator as unknown as z.ZodEnum<{ [K in CalendarEventResponse]: K }>;

export const CalendarEventStatusSchema = declared.CalendarEventStatus
  .validator as unknown as z.ZodEnum<{ [K in CalendarEventStatus]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
