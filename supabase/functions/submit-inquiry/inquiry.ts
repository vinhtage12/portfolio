// Rules of the JD form. The browser and the Edge Function both import this file,
// so keep it free of dependencies.

export enum InquiryField {
  SenderName = 'senderName',
  CompanyName = 'companyName',
  Email = 'email',
  RoleTitle = 'roleTitle',
  WorkMode = 'workMode',
  Compensation = 'compensation',
  File = 'file',
  Message = 'message'
}

export enum WorkMode {
  OnSite = 'on_site',
  Hybrid = 'hybrid',
  Remote = 'remote'
}

export enum InquiryError {
  Required = 'required',
  TooLong = 'tooLong',
  InvalidEmail = 'invalidEmail',
  InvalidOption = 'invalidOption',
  FileType = 'fileType',
  FileTooLarge = 'fileTooLarge'
}

export type InquiryErrors = Partial<Record<InquiryField, InquiryError>>;
type TextField = Exclude<InquiryField, InquiryField.File>;

export const MAX_LENGTH: Record<TextField, number> = {
  [InquiryField.SenderName]: 120,
  [InquiryField.CompanyName]: 160,
  [InquiryField.Email]: 254,
  [InquiryField.RoleTitle]: 160,
  [InquiryField.WorkMode]: 20,
  [InquiryField.Compensation]: 120,
  [InquiryField.Message]: 5000
};
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
/** Name of the hidden input the Turnstile widget adds to the form. */
export const TURNSTILE_FIELD = 'cf-turnstile-response';

const OPTIONAL_FIELDS: InquiryField[] = [
  InquiryField.WorkMode,
  InquiryField.Compensation
];
const EMAIL_PATTERN = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;
const FILE_NAME_PATTERN = /\.(pdf|docx)$/i;
const CONTROL_CHARACTERS = /\p{Cc}+/gu;

const FILE_TYPES = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
} as const;

export interface IFileType {
  extension: keyof typeof FILE_TYPES;
  contentType: string;
}

/** The message keeps its line breaks; every other field is a single line. */
export const readText = (form: FormData, field: TextField): string => {
  const value = form.get(field);
  if (typeof value !== 'string') {
    return '';
  }
  if (field === InquiryField.Message) {
    return value.replaceAll('\0', '').trim();
  }
  return value.replace(CONTROL_CHARACTERS, ' ').trim();
};

/** A file input left empty still sends a file, with no name and no content. */
export const readFile = (form: FormData): File | null => {
  const value = form.get(InquiryField.File);
  return value instanceof File && value.name ? value : null;
};

const getTextError = (
  field: TextField,
  value: string
): InquiryError | undefined => {
  if (!value) {
    return OPTIONAL_FIELDS.includes(field) ? undefined : InquiryError.Required;
  }
  if (value.length > MAX_LENGTH[field]) {
    return InquiryError.TooLong;
  }
  if (field === InquiryField.Email && !EMAIL_PATTERN.test(value)) {
    return InquiryError.InvalidEmail;
  }
  const isWorkMode = Object.values<string>(WorkMode).includes(value);
  if (field === InquiryField.WorkMode && !isWorkMode) {
    return InquiryError.InvalidOption;
  }
  return undefined;
};

const getFileError = (file: File | null): InquiryError | undefined => {
  if (!file) {
    return undefined;
  }
  if (!FILE_NAME_PATTERN.test(file.name)) {
    return InquiryError.FileType;
  }
  return file.size > MAX_FILE_BYTES ? InquiryError.FileTooLarge : undefined;
};

/** Only the fields that are wrong, in the order of the form. */
export const validateInquiry = (form: FormData): InquiryErrors => {
  const errors: InquiryErrors = {};
  for (const field of Object.values(InquiryField)) {
    const error =
      field === InquiryField.File
        ? getFileError(readFile(form))
        : getTextError(field, readText(form, field));
    if (error) {
      errors[field] = error;
    }
  }
  return errors;
};

/** Reads the type from the content: a name and a declared type can both lie. */
export const detectFileType = (bytes: Uint8Array): IFileType | null => {
  const text = new TextDecoder('latin1').decode(bytes);
  if (text.startsWith('%PDF-')) {
    return { extension: 'pdf', contentType: FILE_TYPES.pdf };
  }
  // A DOCX is a zip; the names of its entries are stored uncompressed.
  if (text.startsWith('PK\x03\x04') && text.includes('word/document.xml')) {
    return { extension: 'docx', contentType: FILE_TYPES.docx };
  }
  return null;
};
