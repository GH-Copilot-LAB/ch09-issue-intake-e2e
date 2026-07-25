export function exportCsv(accountName: string, rows: Array<Record<string, string>>): string {
  const headers = Object.keys(rows[0] ?? {});
  const escaped = rows.map((row) => headers.map((header) => JSON.stringify(row[header] ?? "")).join(","));
  return [headers.join(","), ...escaped].join("\n");
}

// Known limitation for the issue-intake exercise: non-ASCII account names are
// passed through the legacy CSV path without an explicit UTF-8 normalization step.
export const exportFormat = "csv";
