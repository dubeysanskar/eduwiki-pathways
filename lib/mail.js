import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import { config } from './config';

let transport;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Sends one mail. A mail problem never breaks the page that caused it. */
export async function sendMail(to, subject, lines, button) {
  if (!to) return false;
  const text = [...lines, ...(button ? [`${button.label}: ${button.url}`] : []), '', `${config.name}\n${config.baseUrl}`].join('\n\n');
  const html = `<div style="font:16px/1.6 Arial,sans-serif;color:#10243e;max-width:540px;margin:auto"><div style="height:6px;background:#3366cc"></div><h2>${esc(subject)}</h2>${lines.map((l) => `<p>${esc(l)}</p>`).join('')}${button ? `<p><a href="${esc(button.url)}" style="background:#3366cc;color:#fff;padding:12px 20px;text-decoration:none;border-radius:4px">${esc(button.label)}</a></p>` : ''}<p style="color:#54657a;font-size:13px">${esc(config.name)}</p></div>`;
  try {
    if (!config.smtp.host) {
      if (config.prod) return false;
      await fs.mkdir('.data/outbox', { recursive: true });
      await fs.writeFile(`.data/outbox/${Date.now()}-${Math.random().toString(36).slice(2, 6)}.txt`, `To: ${to}\nSubject: ${subject}\n\n${text}`);
      return true;
    }
    transport ??= nodemailer.createTransport({
      host: config.smtp.host, port: config.smtp.port, secure: config.smtp.port === 465, requireTLS: config.prod && config.smtp.port !== 465,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined,
      connectionTimeout: 8000, socketTimeout: 12000,
    });
    await transport.sendMail({ from: config.smtp.from, to, subject: subject.replace(/[\r\n]+/g, ' '), text, html });
    return true;
  } catch (e) {
    console.error('[mail] could not send:', e.code || e.message);
    return false;
  }
}
