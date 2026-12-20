/*
  CSV files that open cleanly in Excel and Google Sheets ("Download as
  Excel"): UTF-8 with a byte-order mark (so "Aké" shows correctly), CRLF
  line ends, every cell quoted. A cell starting with = + - @ (or a tab or
  carriage return) gets a leading apostrophe, so a form entry can't run a
  formula when the file is opened (CSV injection).
*/
import "server-only";

export function csvCell(value: unknown): string {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export function toCsv(header: string[], rows: unknown[][]): string {
  return "﻿" + [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
}
