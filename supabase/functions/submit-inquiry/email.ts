import { InquiryField, WorkMode, readText } from './inquiry.ts';

const WORK_MODE_LABELS: Record<string, string> = {
  [WorkMode.OnSite]: 'Tại văn phòng',
  [WorkMode.Hybrid]: 'Hybrid',
  [WorkMode.Remote]: 'Remote'
};
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

const escapeHtml = (value: string): string => {
  return value.replace(/[&<>"']/g, character => {
    return HTML_ENTITIES[character] ?? character;
  });
};

/** What the sender typed is escaped: it must not become markup in the owner's inbox. */
export const renderEmail = (form: FormData, fileUrl: string | null): string => {
  const workMode = readText(form, InquiryField.WorkMode);
  const rows = [
    ['Người gửi', readText(form, InquiryField.SenderName)],
    ['Công ty', readText(form, InquiryField.CompanyName)],
    ['Email', readText(form, InquiryField.Email)],
    ['Vị trí tuyển', readText(form, InquiryField.RoleTitle)],
    ['Hình thức làm việc', WORK_MODE_LABELS[workMode] ?? ''],
    ['Mức lương', readText(form, InquiryField.Compensation)]
  ].map(([label = '', value = '']) => {
    return `<tr><td style="padding:4px 16px 4px 0;color:#465b53">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value) || 'Không có'}</strong></td></tr>`;
  });
  const file = fileUrl
    ? `<a href="${escapeHtml(fileUrl)}">Tải file JD</a> (link hết hạn sau 7 ngày)`
    : 'Người gửi không đính kèm file JD.';

  return `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#16241f">
<table style="border-collapse:collapse">${rows.join('')}</table>
<p style="white-space:pre-wrap">${escapeHtml(readText(form, InquiryField.Message))}</p>
<p>${file}</p>
</div>`;
};
