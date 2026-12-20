export type SettingValue = string | number | boolean | null | SettingValue[] | { [key:string]: SettingValue };
export interface SettingRule { type: "string"|"number"|"boolean"|"object"|"array"; min?: number; max?: number; }
