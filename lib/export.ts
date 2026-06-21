// Export-Funktionen: CSV (Leads / Follow-ups), Markdown (Antworten), JSON (Gespräch).

import { INQUIRY_LABELS, LEAD_STATUS_LABELS, PLATFORM_LABELS } from "@/lib/constants";
import type { InquiryType, LeadStatus, Platform, ReplyVariant } from "@/lib/dm/types";
import { formatDate, formatDateTime } from "@/lib/format";

function csvEscape(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  if (/[",\n;]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [headers.map(csvEscape).join(";")];
  for (const row of rows) {
    lines.push(row.map(csvEscape).join(";"));
  }
  // BOM für korrekte Umlaute in Excel
  return "﻿" + lines.join("\r\n");
}

export interface LeadExport {
  name: string;
  platform: string;
  status: string;
  leadScore: number;
  inquiryType?: string | null;
  followUpDate?: Date | string | null;
  nextAction?: string | null;
  notes?: string | null;
  message?: string | null;
  createdAt?: Date | string | null;
}

export function leadsToCsv(leads: LeadExport[]): string {
  const headers = [
    "Name",
    "Plattform",
    "Status",
    "Lead Score",
    "Anfrage-Typ",
    "Follow-up",
    "Nächste Aktion",
    "Notizen",
    "Nachricht",
    "Erstellt",
  ];
  const rows = leads.map((l) => [
    l.name,
    PLATFORM_LABELS[l.platform as Platform] ?? l.platform,
    LEAD_STATUS_LABELS[l.status as LeadStatus] ?? l.status,
    l.leadScore,
    l.inquiryType ? (INQUIRY_LABELS[l.inquiryType as InquiryType] ?? l.inquiryType) : "",
    l.followUpDate ? formatDate(l.followUpDate) : "",
    l.nextAction ?? "",
    l.notes ?? "",
    l.message ?? "",
    l.createdAt ? formatDate(l.createdAt) : "",
  ]);
  return toCsv(headers, rows);
}

export interface FollowUpExport {
  leadName: string;
  platform: string;
  dueDate: Date | string;
  status: string;
  stage?: string | null;
  message?: string | null;
}

export function followupsToCsv(items: FollowUpExport[]): string {
  const headers = ["Lead", "Plattform", "Fällig am", "Status", "Stufe", "Nachricht"];
  const rows = items.map((f) => [
    f.leadName,
    PLATFORM_LABELS[f.platform as Platform] ?? f.platform,
    formatDate(f.dueDate),
    f.status,
    f.stage ?? "",
    f.message ?? "",
  ]);
  return toCsv(headers, rows);
}

export interface ReplyExportMeta {
  platform?: string;
  inquiryLabel?: string;
  leadScore?: number;
  contactName?: string;
  message?: string;
}

export function repliesToMarkdown(variants: ReplyVariant[], meta: ReplyExportMeta = {}): string {
  const parts: string[] = [];
  parts.push(`# DM Sales Assistant – Antwortvorschläge`);
  parts.push("");
  if (meta.platform) parts.push(`- **Plattform:** ${PLATFORM_LABELS[meta.platform as Platform] ?? meta.platform}`);
  if (meta.contactName) parts.push(`- **Kontakt:** ${meta.contactName}`);
  if (meta.inquiryLabel) parts.push(`- **Anfrage-Typ:** ${meta.inquiryLabel}`);
  if (typeof meta.leadScore === "number") parts.push(`- **Lead Score:** ${meta.leadScore}/100`);
  parts.push(`- **Exportiert:** ${formatDateTime(new Date())}`);
  parts.push("");
  if (meta.message) {
    parts.push(`> **Eingehende Nachricht:** ${meta.message}`);
    parts.push("");
  }
  parts.push("---");
  for (const v of variants) {
    parts.push("");
    parts.push(`## ${v.title}`);
    if (v.description) parts.push(`_${v.description}_`);
    parts.push("");
    parts.push(v.content);
  }
  parts.push("");
  return parts.join("\n");
}

export interface ConversationExport {
  platform?: string;
  contactName?: string | null;
  niche?: string | null;
  goal?: string | null;
  messages?: { role: string; content: string; createdAt?: Date | string }[];
  replies?: { variantType: string; content: string }[];
  analysis?: unknown;
}

export function conversationToJson(data: ConversationExport): string {
  return JSON.stringify(
    {
      tool: "DM Sales Assistant",
      exportedAt: new Date().toISOString(),
      ...data,
    },
    null,
    2,
  );
}
