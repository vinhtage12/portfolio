import assert from 'node:assert/strict';
import { test } from 'node:test';

import { renderEmail } from './email.ts';
import {
  InquiryError,
  InquiryField,
  MAX_FILE_BYTES,
  detectFileType,
  readText,
  validateInquiry
} from './inquiry.ts';

const createForm = (changes: Record<string, string | File> = {}) => {
  const form = new FormData();
  const values = {
    senderName: 'Ngọc Trần',
    companyName: 'Acme',
    email: 'ngoc@acme.com',
    roleTitle: 'Frontend',
    message: 'Hello',
    ...changes
  };
  for (const [name, value] of Object.entries(values)) {
    form.set(name, value);
  }
  return form;
};
const encode = (text: string) => {
  return new TextEncoder().encode(text);
};

test('accepts a form without the optional fields', () => {
  const emptyFile = new File([], '');
  assert.deepEqual(validateInquiry(createForm({ file: emptyFile })), {});
});

test('reports every wrong field', () => {
  const form = createForm({
    senderName: '  ',
    email: 'ngoc@acme',
    workMode: 'moon',
    message: 'a'.repeat(5001),
    file: new File(['x'], 'jd.exe')
  });
  assert.deepEqual(validateInquiry(form), {
    [InquiryField.SenderName]: InquiryError.Required,
    [InquiryField.Email]: InquiryError.InvalidEmail,
    [InquiryField.WorkMode]: InquiryError.InvalidOption,
    [InquiryField.File]: InquiryError.FileType,
    [InquiryField.Message]: InquiryError.TooLong
  });
});

test('limits the file size', () => {
  const file = new File([new Uint8Array(MAX_FILE_BYTES + 1)], 'jd.PDF');
  assert.deepEqual(validateInquiry(createForm({ file })), {
    [InquiryField.File]: InquiryError.FileTooLarge
  });
});

test('single-line fields cannot carry a line break into the subject', () => {
  const form = createForm({ roleTitle: 'Dev\r\nBcc: a@b.co' });
  assert.equal(readText(form, InquiryField.RoleTitle), 'Dev Bcc: a@b.co');
});

test('reads the file type from the content', () => {
  assert.equal(detectFileType(encode('%PDF-1.7'))?.extension, 'pdf');
  assert.equal(
    detectFileType(encode('PK\x03\x04..word/document.xml'))?.extension,
    'docx'
  );
  assert.equal(detectFileType(encode('PK\x03\x04..xl/workbook.xml')), null);
  assert.equal(detectFileType(encode('<html>')), null);
});

test('escapes what the sender typed', () => {
  const html = renderEmail(
    createForm({ message: '<img src=x onerror="a">' }),
    null
  );
  assert.ok(html.includes('&lt;img src=x onerror=&quot;a&quot;&gt;'));
  assert.ok(!html.includes('<img'));
});
