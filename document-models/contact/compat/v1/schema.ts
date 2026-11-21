/**
 * Version 1 of the Contact document model, under the names
 * its schema-first code exported, for the editors, processors and tests that
 * use them. The types and schemas, which read ../../v1/definition.ts and the inputs its modules declare.
 * Written by ph migrate. New code can use ContactV1 and
 * DocumentOf<typeof ContactV1> from the model instead.
 */
import {
  BaseDocumentHeaderSchema,
  BaseDocumentStateSchema,
  type InputOf,
  type SourceOf,
} from "document-model";
import { z } from "zod";
import * as declared from "../../v1/definition.js";
import * as contactProfileInputs from "../../v1/modules/profile.js";
import * as contactPeopleInputs from "../../v1/modules/people.js";
import * as contactLifecycleInputs from "../../v1/modules/lifecycle.js";

export const contactDocumentType = "sektar/contact";

type Mutable<T> = T extends readonly (infer TItem)[]
  ? Mutable<TItem>[]
  : T extends object
    ? { -readonly [K in keyof T]: Mutable<T[K]> }
    : T;

export type ContactState = Mutable<SourceOf<typeof declared.ContactState>>;

export type PostalAddress = Mutable<SourceOf<typeof declared.PostalAddress>>;

export type BankDetails = Mutable<SourceOf<typeof declared.BankDetails>>;

export type ContactPerson = Mutable<SourceOf<typeof declared.ContactPerson>>;

export type ContactKind = Mutable<SourceOf<typeof declared.ContactKind>>;

export type ContactStatus = Mutable<SourceOf<typeof declared.ContactStatus>>;

export type TransactionCategory = Mutable<
  SourceOf<typeof declared.TransactionCategory>
>;

export type SetProfileInput = InputOf<
  typeof contactProfileInputs.SetProfileInput
>;

export type SetAddressInput = InputOf<
  typeof contactProfileInputs.SetAddressInput
>;

export type SetBankDetailsInput = InputOf<
  typeof contactProfileInputs.SetBankDetailsInput
>;

export type SetPaymentTermsInput = InputOf<
  typeof contactProfileInputs.SetPaymentTermsInput
>;

export type AddTagInput = InputOf<typeof contactProfileInputs.AddTagInput>;

export type RemoveTagInput = InputOf<
  typeof contactProfileInputs.RemoveTagInput
>;

export type AddPersonInput = InputOf<typeof contactPeopleInputs.AddPersonInput>;

export type UpdatePersonInput = InputOf<
  typeof contactPeopleInputs.UpdatePersonInput
>;

export type RemovePersonInput = InputOf<
  typeof contactPeopleInputs.RemovePersonInput
>;

export type ArchiveContactInput = InputOf<
  typeof contactLifecycleInputs.ArchiveContactInput
>;

export const ContactDocumentHeaderSchema = BaseDocumentHeaderSchema.extend({
  documentType: z.literal(contactDocumentType),
});

export const ContactPHStateSchema = BaseDocumentStateSchema.extend({
  global: declared.ContactState.validator,
});

export const ContactDocumentSchema = z.object({
  header: ContactDocumentHeaderSchema,
  state: ContactPHStateSchema,
  initialState: ContactPHStateSchema,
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

export function AddPersonInputSchema(): z.ZodObject<
  Properties<AddPersonInput>
> {
  return contactPeopleInputs.AddPersonInput.validator as unknown as z.ZodObject<
    Properties<AddPersonInput>
  >;
}

export function AddTagInputSchema(): z.ZodObject<Properties<AddTagInput>> {
  return contactProfileInputs.AddTagInput.validator as unknown as z.ZodObject<
    Properties<AddTagInput>
  >;
}

export function ArchiveContactInputSchema(): z.ZodObject<
  Properties<ArchiveContactInput>
> {
  return contactLifecycleInputs.ArchiveContactInput
    .validator as unknown as z.ZodObject<Properties<ArchiveContactInput>>;
}

export function BankDetailsSchema(): z.ZodObject<Properties<BankDetails>> {
  return declared.BankDetails.validator as unknown as z.ZodObject<
    Properties<BankDetails>
  >;
}

export function ContactPersonSchema(): z.ZodObject<Properties<ContactPerson>> {
  return declared.ContactPerson.validator as unknown as z.ZodObject<
    Properties<ContactPerson>
  >;
}

export function ContactStateSchema(): z.ZodObject<Properties<ContactState>> {
  return declared.ContactState.validator as unknown as z.ZodObject<
    Properties<ContactState>
  >;
}

export function PostalAddressSchema(): z.ZodObject<Properties<PostalAddress>> {
  return declared.PostalAddress.validator as unknown as z.ZodObject<
    Properties<PostalAddress>
  >;
}

export function RemovePersonInputSchema(): z.ZodObject<
  Properties<RemovePersonInput>
> {
  return contactPeopleInputs.RemovePersonInput
    .validator as unknown as z.ZodObject<Properties<RemovePersonInput>>;
}

export function RemoveTagInputSchema(): z.ZodObject<
  Properties<RemoveTagInput>
> {
  return contactProfileInputs.RemoveTagInput
    .validator as unknown as z.ZodObject<Properties<RemoveTagInput>>;
}

export function SetAddressInputSchema(): z.ZodObject<
  Properties<SetAddressInput>
> {
  return contactProfileInputs.SetAddressInput
    .validator as unknown as z.ZodObject<Properties<SetAddressInput>>;
}

export function SetBankDetailsInputSchema(): z.ZodObject<
  Properties<SetBankDetailsInput>
> {
  return contactProfileInputs.SetBankDetailsInput
    .validator as unknown as z.ZodObject<Properties<SetBankDetailsInput>>;
}

export function SetPaymentTermsInputSchema(): z.ZodObject<
  Properties<SetPaymentTermsInput>
> {
  return contactProfileInputs.SetPaymentTermsInput
    .validator as unknown as z.ZodObject<Properties<SetPaymentTermsInput>>;
}

export function SetProfileInputSchema(): z.ZodObject<
  Properties<SetProfileInput>
> {
  return contactProfileInputs.SetProfileInput
    .validator as unknown as z.ZodObject<Properties<SetProfileInput>>;
}

export function UpdatePersonInputSchema(): z.ZodObject<
  Properties<UpdatePersonInput>
> {
  return contactPeopleInputs.UpdatePersonInput
    .validator as unknown as z.ZodObject<Properties<UpdatePersonInput>>;
}

export const ContactKindSchema = declared.ContactKind
  .validator as unknown as z.ZodEnum<{ [K in ContactKind]: K }>;

export const ContactStatusSchema = declared.ContactStatus
  .validator as unknown as z.ZodEnum<{ [K in ContactStatus]: K }>;

export const TransactionCategorySchema = declared.TransactionCategory
  .validator as unknown as z.ZodEnum<{ [K in TransactionCategory]: K }>;

type Properties<T> = Required<{ [K in keyof T]: z.ZodType<T[K]> }>;
