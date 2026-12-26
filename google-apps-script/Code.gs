/**
 * Everything you are likely to change lives here.
 * After editing: Deploy > Manage deployments > Edit > New version.
 */
const CONFIG = {
  // Who gets notified. Separate several addresses with commas.
  // Blank = the Google account that owns this script.
  // Replies to a confirmation email go to the first address in the list.
  ADMIN_EMAILS: {
    contact: '',
    demo: '',
    newsletter: '',
    careers: '',
  },

  // Live website address without a trailing slash, e.g. 'https://example.com'.
  // Blank = website buttons are left out of the emails.
  SITE_URL: '',

  TIME_ZONE: 'Asia/Kolkata',
  RESUME_FOLDER: 'Claripa Website Resumes',

  // At most this many confirmations per address, per form, every 6 hours.
  // Extra submissions are still saved and still notify the admins.
  MAX_CONFIRMATIONS: 3,

  // Most submissions accepted per form each hour. Limits the damage a bot can do.
  MAX_PER_HOUR: 60,

  MAX_RESUME_MB: 10,

  // Daily email quota held back for admin notifications.
  RESERVED_QUOTA: 20,
};

const RESUME_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

/** Longest value accepted for a field. Anything not listed: 200. */
const MAX_LENGTHS = { message: 5000, additionalInfo: 1200, linkedinUrl: 500 };

/** One entry per form. `fields` maps submitted keys to sheet columns; all are required except `optional`. */
const FORMS = {
  contact: {
    sheet: 'Contact',
    optional: ['message'],
    sender: 'Claripa',
    status: 'New',
    fields: {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      consent: 'Privacy consent',
    },
  },
  demo: {
    sheet: 'Demo requests',
    optional: ['message'],
    sender: 'Claripa',
    status: 'New',
    fields: {
      interest: 'Interested in',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company',
      companySize: 'Company size',
      country: 'Country',
      message: 'Message',
      consent: 'Privacy consent',
    },
  },
  newsletter: {
    sheet: 'Newsletter',
    optional: [],
    sender: 'Claripa',
    status: 'Subscribed',
    fields: { email: 'Email' },
  },
  careers: {
    sheet: 'Careers',
    optional: ['linkedinUrl', 'additionalInfo', 'resumeUrl'],
    sender: 'HRT Consulting',
    status: 'New',
    fields: {
      fullName: 'Full name',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      linkedinUrl: 'LinkedIn',
      additionalInfo: 'Additional information',
      resumeUrl: 'Resume',
      consent: 'Consent',
    },
  },
};

/**
 * Claripa website forms: Google Sheets storage + email.
 *
 * The website (lib/submitForm.ts) posts JSON here straight from the browser:
 *   { form, data: {...}, resume?: { name, base64 } }
 */

/** Run once from the editor to approve permissions and create the tabs. Safe to run again. */
function setup() {
  Object.keys(FORMS).forEach((form) => getHeaders_(getSheet_(form), form));
  getResumeFolder_();
  console.log('Setup complete. Next: run sendTestEmails, then deploy as a web app.');
}

/** Open the web app URL in a browser to see whether the script is ready. Shows no private data. */
function doGet() {
  const check = (action) => {
    try {
      action();
      return 'ok';
    } catch (error) {
      console.error(error && error.stack ? error.stack : error);
      const message = String(error && error.message);
      if (message === NO_SHEET) return 'not linked to a sheet';
      return /permission|authori[sz]/i.test(message) ? 'permission needed' : 'failed';
    }
  };
  return json_({
    sheet: check(() => getSpreadsheet_().getId()),
    resumeFolder: check(() => getResumeFolder_().getId()),
    email: check(() => MailApp.getRemainingDailyQuota()),
    owner: check(() => Session.getEffectiveUser().getEmail()),
  });
}

/** Sends every template, with sample data, to the script owner only. */
function sendTestEmails() {
  const owner = Session.getEffectiveUser().getEmail();
  Object.keys(SAMPLES).forEach((form) => {
    sendEmail_(form, owner, owner, confirmationEmail_(form, SAMPLES[form], owner));
    sendEmail_(form, owner, owner, adminEmail_(form, SAMPLES[form], getSheetUrl_()));
  });
  console.log('Sent test emails to ' + owner);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const form = body.form;
    if (!Object.prototype.hasOwnProperty.call(FORMS, form)) return json_({ ok: false, error: 'invalid' });
    // Hidden field filled in: a bot. Report success so it doesn't learn to avoid the field.
    if (body.data && body.data.contact_reference) return json_({ ok: true });

    const data = clean_(form, body.data || {});
    const resume = form === 'careers' ? cleanResume_(body.resume) : null;
    if (!data || (form === 'careers' && !resume)) return json_({ ok: false, error: 'invalid' });
    if (!underHourlyLimit_(form)) return json_({ ok: false, error: 'busy' });

    handleSubmission_(form, data, resume);
    return json_({ ok: true });
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    return json_({ ok: false, error: 'server_error' });
  }
}

// ------------------------------------------------------------- Validation
// This URL is public, so nothing the browser sends can be trusted.

/** Returns only the known fields, trimmed, or null when something is wrong. */
function clean_(form, input) {
  const data = {};
  for (const key of Object.keys(FORMS[form].fields)) {
    if (key === 'resumeUrl') continue; // Set by this script
    const value = typeof input[key] === 'string' ? input[key].trim() : '';
    if (!value && FORMS[form].optional.indexOf(key) === -1) return null;
    if (value.length > (MAX_LENGTHS[key] || 200)) return null;
    data[key] = value;
  }
  // One plain address only: no commas, spaces or brackets that could add recipients.
  if (!/^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(data.email)) return null;
  if ('phone' in data && data.phone.length < 7) return null;
  if ('consent' in data) {
    if (data.consent !== 'on') return null;
    data.consent = 'Yes';
  }
  if (data.linkedinUrl && !/^https?:\/\//i.test(data.linkedinUrl)) {
    data.linkedinUrl = 'https://' + data.linkedinUrl;
  }
  return data;
}

function cleanResume_(resume) {
  if (!resume || typeof resume.name !== 'string' || typeof resume.base64 !== 'string') return null;
  const extension = resume.name.split('.').pop().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(RESUME_TYPES, extension)) return null;
  const bytes = resume.base64.length * 0.75;
  if (!bytes || bytes > CONFIG.MAX_RESUME_MB * 1024 * 1024 + 3) return null;
  return { name: resume.name.slice(-120), mimeType: RESUME_TYPES[extension], base64: resume.base64 };
}

function underHourlyLimit_(form) {
  const cache = CacheService.getScriptCache();
  const key = 'hour:' + form + ':' + Math.floor(Date.now() / 3600000);
  const count = Number(cache.get(key)) || 0;
  if (count >= CONFIG.MAX_PER_HOUR) return false;
  cache.put(key, String(count + 1), 3600);
  return true;
}

// ------------------------------------------------------------- Submission

function handleSubmission_(form, data, resume) {
  let resumeFile = null;
  if (form === 'careers') {
    resumeFile = saveResume_(data, resume);
    data.resumeUrl = resumeFile.getUrl();
  }

  const id = saveRow_(form, data);
  if (!id) return; // Already subscribed to the newsletter

  // The submission is stored by now, so an email problem must not fail the request.
  const admins = getAdmins_(form);
  const results = [
    attempt_('Admin', () => {
      const email = adminEmail_(form, data, getSheetUrl_());
      if (resumeFile) email.attachments = [resumeFile.getBlob()];
      sendEmail_(form, admins, data.email, email);
      return 'sent';
    }),
    attempt_('Confirmation', () => {
      if (!canConfirm_(form, data.email)) return 'skipped (limit)';
      const replyTo = admins.split(',')[0].trim();
      sendEmail_(form, data.email, replyTo, confirmationEmail_(form, data, replyTo));
      return 'sent';
    }),
  ];
  attempt_('Email log', () => setEmailResult_(form, id, results.join(', ')));
}

// ---------------------------------------------------------------- Storage

/** Appends a row and returns its ID, or null for an existing subscriber. */
function saveRow_(form, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = getSheet_(form);
    const headers = getHeaders_(sheet, form);
    if (form === 'newsletter' && isSubscribed_(sheet, headers, data.email)) return null;

    const id = Utilities.getUuid();
    const values = { 'Submitted at': new Date(), Status: FORMS[form].status, ID: id };
    Object.entries(FORMS[form].fields).forEach(([key, header]) => {
      values[header] = asText_(data[key]);
    });
    // Matched by header name, so columns can be reordered and extra ones added.
    const row = headers.map((header) => (header in values ? values[header] : ''));
    sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return id;
  } finally {
    lock.releaseLock();
  }
}

/** The leading apostrophe forces plain text: no formula injection, and +91 numbers survive. */
function asText_(value) {
  return value ? "'" + String(value) : '';
}

function isSubscribed_(sheet, headers, email) {
  const emailCol = headers.indexOf('Email');
  const statusCol = headers.indexOf('Status');
  return sheet
    .getDataRange()
    .getValues()
    .slice(1)
    .some(
      (row) =>
        String(row[emailCol]).toLowerCase() === email.toLowerCase() &&
        String(row[statusCol]).toLowerCase() === 'subscribed'
    );
}

function setEmailResult_(form, id, result) {
  const sheet = getSheet_(form);
  const headers = getHeaders_(sheet, form);
  const cell = sheet
    .getRange(1, headers.indexOf('ID') + 1, sheet.getLastRow(), 1)
    .createTextFinder(id)
    .matchEntireCell(true)
    .findNext();
  if (cell) sheet.getRange(cell.getRow(), headers.indexOf('Emails') + 1).setValue(result);
}

const NO_SHEET = 'Open this script from the Google Sheet: Extensions > Apps Script.';

/** Uses the sheet this script belongs to, and remembers it. */
function getSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SPREADSHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error(NO_SHEET);
  props.setProperty('SPREADSHEET_ID', spreadsheet.getId());
  return spreadsheet;
}

function getResumeFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('RESUME_FOLDER_ID');
  if (id) return DriveApp.getFolderById(id);
  const folder = DriveApp.createFolder(CONFIG.RESUME_FOLDER);
  props.setProperty('RESUME_FOLDER_ID', folder.getId());
  return folder;
}

function getSheetUrl_() {
  return getSpreadsheet_().getUrl();
}

function getSheet_(form) {
  const spreadsheet = getSpreadsheet_();
  const name = FORMS[form].sheet;
  return spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
}

/** Returns the header row, adding any column that is missing. */
function getHeaders_(sheet, form) {
  const width = sheet.getLastColumn();
  const headers = width ? sheet.getRange(1, 1, 1, width).getValues()[0].map(String) : [];
  const wanted = ['Submitted at', 'Status'].concat(Object.values(FORMS[form].fields), ['Emails', 'ID']);
  const missing = wanted.filter((header) => headers.indexOf(header) === -1);
  if (missing.length) {
    sheet
      .getRange(1, width + 1, 1, missing.length)
      .setValues([missing])
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#002e40');
    sheet.setFrozenRows(1);
    if (!width) sheet.getRange('A2:A').setNumberFormat('dd mmm yyyy, hh:mm');
  }
  return headers.concat(missing);
}

function saveResume_(data, resume) {
  const folder = getResumeFolder_();
  const name = data.fullName + ' - ' + resume.name;
  return folder.createFile(Utilities.newBlob(Utilities.base64Decode(resume.base64), resume.mimeType, name));
}

// ------------------------------------------------------------------ Email

function getAdmins_(form) {
  return CONFIG.ADMIN_EMAILS[form] || Session.getEffectiveUser().getEmail();
}

/** Stops the form being used to flood someone's inbox or to drain the daily quota. */
function canConfirm_(form, email) {
  if (MailApp.getRemainingDailyQuota() <= CONFIG.RESERVED_QUOTA) return false;
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email.toLowerCase());
  const key = form + ':' + Utilities.base64Encode(digest);
  const cache = CacheService.getScriptCache();
  const count = Number(cache.get(key)) || 0;
  if (count >= CONFIG.MAX_CONFIRMATIONS) return false;
  cache.put(key, String(count + 1), 21600);
  return true;
}

function sendEmail_(form, to, replyTo, email) {
  MailApp.sendEmail({
    to: to,
    replyTo: replyTo,
    name: FORMS[form].sender,
    subject: email.subject.replace(/\s+/g, ' ').slice(0, 200),
    body: email.text,
    htmlBody: email.html,
    inlineImages: { logo: Utilities.newBlob(Utilities.base64Decode(LOGO_BASE64), 'image/png', 'claripa.png') },
    attachments: email.attachments || [],
  });
}

function attempt_(label, action) {
  try {
    return label + ': ' + action();
  } catch (error) {
    console.error(label + ' failed: ' + (error && error.stack ? error.stack : error));
    return label + ': FAILED';
  }
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Email templates. Each returns { subject, text, html }.
 * Tables and inline styles are deliberate: Outlook and Gmail need them.
 */

const FONT = "font-family:Sora,'Segoe UI',Helvetica,Arial,sans-serif;";

// ----------------------------------------------------------- Confirmations

function confirmationEmail_(form, data, replyTo) {
  const name = stripLinks_(data.firstName || String(data.fullName || '').split(' ')[0]);
  const copy = CONFIRMATIONS[form](data);
  const unsubscribe = 'mailto:' + replyTo + '?subject=Unsubscribe';

  return build_({
    subject: copy.subject,
    preheader: copy.intro,
    title: copy.title,
    greeting: name ? 'Hi ' + name + ',' : 'Hello,',
    paragraphs: [copy.intro].concat(copy.more || []),
    steps: copy.steps,
    // Links are removed here so nobody can use the form to send them to a third party.
    rows: (copy.summary || []).map(([label, value]) => [label, stripLinks_(value)]),
    rowsTitle: 'What you sent us',
    button: CONFIG.SITE_URL && copy.button ? { label: copy.button[0], url: CONFIG.SITE_URL + copy.button[1] } : null,
    signoff: copy.signoff,
    footer: copy.footer,
    footerLink: form === 'newsletter' ? { label: 'Unsubscribe', url: unsubscribe } : null,
  });
}

const CONFIRMATIONS = {
  contact: (data) => ({
    subject: 'We’ve received your message',
    title: 'Thanks for getting in touch.',
    intro: 'Your message has reached our team. We’ll reply within one business day.',
    more: ['If you’d like to add anything in the meantime, reply to this email.'],
    summary: [
      ['Phone', data.phone],
      ['Message', data.message],
    ],
    button: ['Explore the platform', '/platform'],
    signoff: 'The Claripa team',
    footer: 'You’re receiving this because this address was used on the Claripa contact form.',
  }),

  demo: (data) => {
    const isDemo = !data.interest || data.interest === 'Demo';
    return {
      subject: isDemo ? 'Your Claripa demo request' : 'We’ve received your Claripa enquiry',
      title: isDemo ? 'Your demo request is in.' : 'We’ve got your enquiry.',
      intro: isDemo
        ? 'Thanks for your interest in Claripa. We’ll contact you within one business day to agree a time.'
        : 'Thanks for your interest in Claripa. The right person will contact you within one business day.',
      steps: isDemo
        ? [
            'We review what you’ve told us about your team.',
            'We contact you to agree a time that works.',
            'You see Claripa set up around your teams, with an HR expert on the call.',
          ]
        : null,
      summary: [
        ['Interested in', data.interest],
        ['Company', data.company],
        ['Company size', data.companySize],
        ['Phone', data.phone],
        ['Message', data.message],
      ],
      button: ['Explore the platform', '/platform'],
      signoff: 'The Claripa team',
      footer: 'You’re receiving this because this address was used to request a demo from Claripa.',
    };
  },

  newsletter: () => ({
    subject: 'You’re subscribed to Claripa insights',
    title: 'You’re on the list.',
    intro: 'Thanks for subscribing. We’ll send you short, practical insights written for busy leaders.',
    button: ['Read the latest insights', '/insight'],
    signoff: 'The Claripa team',
    footer: 'You’re receiving this because this address was used to subscribe to Claripa insights.',
  }),

  careers: () => ({
    subject: 'We’ve received your profile',
    title: 'Thank you for connecting with HRT.',
    intro: 'Your profile and resume are now part of the HRT Talent Network.',
    more: [
      'Our team will review your background and contact you if an opportunity matches your experience, skills and goals.',
      'If your details change, reply to this email with the update.',
    ],
    signoff: 'The HRT Consulting team',
    footer: 'You’re receiving this because this address was used to join the HRT Talent Network.',
  }),
};

// ----------------------------------------------------- Admin notifications

const ADMIN_COPY = {
  contact: { tag: 'Contact', title: 'New contact message' },
  demo: { tag: 'Demo', title: 'New demo request' },
  newsletter: { tag: 'Newsletter', title: 'New subscriber' },
  careers: { tag: 'Careers', title: 'New talent profile' },
};

function adminEmail_(form, data, sheetUrl) {
  const copy = ADMIN_COPY[form];
  const name = data.fullName || [data.firstName, data.lastName].filter(Boolean).join(' ');
  const isEnquiry = form === 'demo' && data.interest && data.interest !== 'Demo';
  const who = [name || data.email, data.company].filter(Boolean).join(', ');

  return build_({
    subject: '[' + (isEnquiry ? data.interest : copy.tag) + '] ' + who,
    preheader: data.message || data.additionalInfo || data.email,
    title: isEnquiry ? 'New ' + data.interest.toLowerCase() + ' enquiry' : copy.title,
    paragraphs: ['Received ' + Utilities.formatDate(new Date(), CONFIG.TIME_ZONE, "d MMM yyyy 'at' HH:mm") + '.'],
    rows: Object.entries(FORMS[form].fields)
      .filter(([key]) => key !== 'consent')
      .map(([key, label]) => [label, data[key], adminLink_(key, data[key])]),
    button: form === 'newsletter' ? null : { label: 'Reply by email', url: mailto_(data.email) },
    footer: 'Sent by the website forms script. Every submission is saved in Google Sheets.',
    footerLink: { label: 'Open the sheet', url: sheetUrl },
  });
}

function mailto_(email) {
  return 'mailto:' + encodeURIComponent(email).replace('%40', '@');
}

function adminLink_(key, value) {
  if (!value) return null;
  if (key === 'email') return mailto_(value);
  if (key === 'phone') return 'tel:' + value.replace(/[^\d+]/g, '');
  if (/Url$/.test(key) && /^https?:\/\//i.test(value)) return value;
  return null;
}

// ------------------------------------------------------------------ Layout

function build_(email) {
  const rows = (email.rows || []).filter(([, value]) => value);
  return { subject: email.subject, text: buildText_(email, rows), html: buildHtml_(email, rows) };
}

function buildText_(email, rows) {
  const parts = [email.title];
  if (email.greeting) parts.push(email.greeting);
  parts.push(...email.paragraphs);
  if (email.steps) parts.push('What happens next:\n' + email.steps.map((step, i) => i + 1 + '. ' + step).join('\n'));
  if (rows.length) parts.push(rows.map(([label, value]) => label + ': ' + value).join('\n'));
  if (email.button) parts.push(email.button.label + ': ' + email.button.url);
  if (email.signoff) parts.push(email.signoff);
  parts.push('--\n' + email.footer);
  if (email.footerLink) parts.push(email.footerLink.label + ': ' + email.footerLink.url);
  return parts.join('\n\n');
}

function buildHtml_(email, rows) {
  const table = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
  const p = (text) =>
    `<p style="margin:0 0 16px;${FONT}font-size:16px;line-height:1.6;color:#3f5560;">${escape_(text)}</p>`;
  const label = (text) =>
    `<p style="margin:0 0 12px;${FONT}font-size:14px;font-weight:600;color:#002e40;">${escape_(text)}</p>`;

  const steps = email.steps
    ? `<div style="padding:12px 0 8px;">${label('What happens next')}${table}>${email.steps
        .map(
          (step, i) =>
            `<tr><td width="32" valign="top" style="padding:0 0 12px;${FONT}font-size:16px;line-height:1.5;font-weight:600;color:#c2540a;">${i + 1}</td>` +
            `<td valign="top" style="padding:0 0 12px;${FONT}font-size:16px;line-height:1.5;color:#3f5560;">${escape_(step)}</td></tr>`
        )
        .join('')}</table></div>`
    : '';

  const details = rows.length
    ? `<div style="padding:12px 0 8px;">${email.rowsTitle ? label(email.rowsTitle) : ''}${table}>${rows
        .map(([name, value, link]) => {
          const text = escape_(value).replace(/\r?\n/g, '<br>');
          const content = link ? `<a href="${escape_(link)}" style="color:#174453;">${text}</a>` : text;
          return (
            `<tr><td width="132" valign="top" style="padding:12px 12px 12px 0;border-top:1px solid #e3e8ea;${FONT}font-size:14px;line-height:1.5;color:#62737a;">${escape_(name)}</td>` +
            `<td valign="top" style="padding:12px 0;border-top:1px solid #e3e8ea;${FONT}font-size:14px;line-height:1.5;color:#002e40;word-break:break-word;">${content}</td></tr>`
          );
        })
        .join('')}</table></div>`
    : '';

  const button = email.button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 24px;"><tr><td bgcolor="#254f5f" style="border-radius:999px;">` +
      `<a href="${escape_(email.button.url)}" style="display:inline-block;padding:14px 28px;${FONT}font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">${escape_(email.button.label)}</a></td></tr></table>`
    : '';

  const signoff = email.signoff
    ? `<p style="margin:16px 0 0;${FONT}font-size:16px;line-height:1.6;color:#002e40;">${escape_(email.signoff)}</p>`
    : '';

  const footerLink = email.footerLink
    ? ` <a href="${escape_(email.footerLink.url)}" style="color:#174453;">${escape_(email.footerLink.label)}</a>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape_(email.subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f7f6f3;">
<div style="display:none;max-height:0;overflow:hidden;">${escape_(String(email.preheader || '').slice(0, 140))}</div>
${table} bgcolor="#f7f6f3"><tr><td align="center" style="padding:32px 12px;">
${table} style="max-width:600px;">
<tr><td bgcolor="#002e40" style="padding:28px 32px;border-radius:16px 16px 0 0;">
<img src="cid:logo" width="150" alt="Claripa" style="display:block;width:150px;height:auto;border:0;${FONT}font-size:22px;font-weight:600;color:#ffffff;">
</td></tr>
<tr><td bgcolor="#ffffff" style="padding:36px 32px 32px;border-radius:0 0 16px 16px;">
<h1 style="margin:0 0 20px;${FONT}font-size:26px;line-height:1.25;font-weight:600;color:#002e40;">${escape_(email.title)}</h1>
${email.greeting ? p(email.greeting) : ''}${email.paragraphs.map(p).join('')}${steps}${details}${button}${signoff}
</td></tr>
<tr><td style="padding:20px 32px;${FONT}font-size:13px;line-height:1.6;color:#62737a;">${escape_(email.footer)}${footerLink}</td></tr>
</table>
</td></tr></table>
</body>
</html>`;
}

function escape_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripLinks_(value) {
  return String(value || '').replace(/https?:\/\/\S+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[/:?#]\S*)?/gi, '[link removed]');
}

// ----------------------------------------------- Samples for sendTestEmails

const SAMPLES = {
  contact: {
    firstName: 'Asha',
    lastName: 'Rao',
    email: 'asha@example.com',
    phone: '+91 98765 43210',
    message: 'We’re reviewing how we run performance cycles.\nCould someone walk us through the options?',
    consent: 'Yes',
  },
  demo: {
    interest: 'Demo',
    firstName: 'Asha',
    lastName: 'Rao',
    email: 'asha@example.com',
    phone: '+91 98765 43210',
    company: 'Example Ltd',
    companySize: '251–1,000',
    country: 'India',
    message: 'We have six teams across two offices and want to see goal tracking.',
    consent: 'Yes',
  },
  newsletter: { email: 'asha@example.com' },
  careers: {
    fullName: 'Asha Rao',
    email: 'asha@example.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    linkedinUrl: 'https://www.linkedin.com/in/example',
    additionalInfo: 'Interested in HR analytics roles.',
    resumeUrl: 'https://drive.google.com/',
    consent: 'Yes',
  },
};

// White Claripa logo (320px PNG), attached inline so emails never depend on the website being up.
const LOGO_BASE64 =
  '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' +
  'AElFTkSuQmCC' +
  '';
