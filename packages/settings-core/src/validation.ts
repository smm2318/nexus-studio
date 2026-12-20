import type { SettingRule, SettingValue } from "./types.js";
export function validateSetting(value: SettingValue, rule: SettingRule): boolean {
 const ok = rule.type === "array" ? Array.isArray(value) : rule.type === "object" ? typeof value === "object" && value !== null && !Array.isArray(value) : typeof value === rule.type;
 if (!ok) return false; if (typeof value === "number" && (!Number.isFinite(value) || (rule.min !== undefined && value < rule.min) || (rule.max !== undefined && value > rule.max))) return false; return true;
}
