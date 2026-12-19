export type DiagnosticSeverity = "error" | "warning" | "information" | "hint";
export interface Diagnostic { source: string; code?: string; message: string; severity: DiagnosticSeverity; line: number; column: number; }
export function sortDiagnostics(items: Diagnostic[]): Diagnostic[] {
  const rank: Record<DiagnosticSeverity, number> = { error: 0, warning: 1, information: 2, hint: 3 };
  return [...items].sort((a, b) => a.line - b.line || a.column - b.column || rank[a.severity] - rank[b.severity]);
}
