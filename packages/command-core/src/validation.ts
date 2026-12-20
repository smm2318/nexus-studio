import type { CommandDefinition } from "./types.js";
export function validateCommand(value: CommandDefinition): void {
 if (!/^[a-z][a-z0-9._-]{1,100}$/.test(value.id)) throw new Error("Invalid command id");
 if (!value.title.trim() || !value.command.trim()) throw new Error("Command title and executable are required");
 if ((value.args ?? []).some(x => x.includes("\0"))) throw new Error("Command arguments cannot contain NUL");
}
