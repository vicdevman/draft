import type { Brief } from "../types";
import type { EmailMessage } from "./types";

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const layout = (inner: string, footer: string) => `<!doctype html>
<html><body style="margin:0;background:#faf8f4;color:#26211c;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:32px 20px">
<p style="font-size:18px;font-weight:700;margin:0 0 24px">draft<span style="color:#c4502b">.</span></p>
${inner}
<p style="margin-top:32px;border-top:1px solid #e7e0d5;padding-top:16px;font-size:12px;line-height:1.6;color:#847a6e">${footer}</p>
</div></body></html>`;

const button = (href: string, label: string) =>
  `<p style="margin:28px 0"><a href="${escape(href)}" style="background:#26211c;color:#faf8f4;text-decoration:none;padding:12px 20px;border-radius:8px;font-size:14px;font-weight:600">${escape(label)}</a></p>`;

export function briefEmail(input: {
  to: string;
  brief: Brief;
  siteUrl: string;
  unsubscribeDeskUrl: string;
  unsubscribeAllUrl: string;
  oneClickUrl: string;
}): EmailMessage {
  const { brief, siteUrl } = input;
  const url = `${siteUrl}/b/${brief.id}`;
  const byId = new Map(brief.sources.map((source) => [source.sid, source]));

  const items = brief.items
    .map((item) => {
      const links = item.sourceIds
        .map((sid) => byId.get(sid))
        .filter((source) => source !== undefined)
        .map((source) => `<a href="${escape(source.url)}" style="color:#c4502b">${escape(source.publisher)}</a>`)
        .join(" · ");
      return `<h2 style="font-size:17px;margin:28px 0 8px">${escape(item.heading)}</h2>
<p style="font-size:15px;line-height:1.65;margin:0 0 8px">${escape(item.body)}</p>
<p style="font-size:14px;line-height:1.6;margin:0 0 6px"><strong>Why it matters:</strong> ${escape(item.whyItMatters)}</p>
<p style="font-size:12px;margin:0">${links}</p>`;
    })
    .join("");

  const html = layout(
    `<p style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#c4502b;margin:0">${escape(brief.deskTitle)} · Issue ${brief.issueNumber}</p>
<h1 style="font-family:Georgia,serif;font-weight:400;font-size:30px;line-height:1.15;margin:10px 0">${escape(brief.title)}</h1>
<p style="font-size:15px;color:#6b6258;margin:0 0 20px">${escape(brief.dek)}</p>
<p style="font-size:15px;line-height:1.65">${escape(brief.whatChanged)}</p>
${items}
${button(url, "Read with sources")}`,
    `Researched and drafted with AI from the linked sources. Check important facts at the source.<br>
<a href="${escape(input.unsubscribeDeskUrl)}" style="color:#847a6e">Stop emails from this desk</a> · <a href="${escape(input.unsubscribeAllUrl)}" style="color:#847a6e">Stop all emails</a>`,
  );

  const text = [
    `${brief.deskTitle} — Issue ${brief.issueNumber}`,
    brief.title,
    brief.dek,
    brief.whatChanged,
    ...brief.items.map(
      (item) =>
        `${item.heading}\n${item.body}\nWhy it matters: ${item.whyItMatters}\n${item.sourceIds
          .map((sid) => byId.get(sid)?.url)
          .filter(Boolean)
          .join("\n")}`,
    ),
    `Read online: ${url}`,
    `Researched and drafted with AI. Stop emails from this desk: ${input.unsubscribeDeskUrl}`,
  ].join("\n\n");

  return {
    to: input.to,
    subject: `${brief.deskTitle}: ${brief.title}`,
    html,
    text,
    headers: {
      "List-Unsubscribe": `<${input.oneClickUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

export function reviewEmail(input: { to: string; brief: Brief; siteUrl: string }): EmailMessage {
  const url = `${input.siteUrl}/b/${input.brief.id}`;
  return {
    to: input.to,
    subject: `Review needed: ${input.brief.title}`,
    html: layout(
      `<h1 style="font-family:Georgia,serif;font-weight:400;font-size:26px">A brief is waiting for your approval</h1>
<p style="font-size:15px;line-height:1.65">${escape(input.brief.deskTitle)} filed “${escape(input.brief.title)}”. Subscribers will not receive it until you approve it.</p>
${button(url, "Review the brief")}`,
      "You get this because you curate a public desk with review turned on.",
    ),
    text: `${input.brief.deskTitle} filed "${input.brief.title}". Review it: ${url}`,
  };
}
