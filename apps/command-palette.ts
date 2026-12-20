export type CommandContext = { workspaceRoot?: string; activeFile?: string };
export type CommandDefinition = { id: string; title: string; category: string; run: (context: CommandContext) => Promise<void> | void };
export function createCommandRegistry(commands: CommandDefinition[]) {
 const ids = new Set<string>();
 for (const command of commands) { if (!/^[a-z][a-z0-9.-]+$/.test(command.id)) throw new Error('Invalid command id'); if (ids.has(command.id)) throw new Error('Duplicate command id'); ids.add(command.id); }
 return { list: () => [...commands], async execute(id: string, context: CommandContext = {}) { const command = commands.find((item) => item.id === id); if (!command) throw new Error('Command unavailable: ' + id); await command.run(context); } };
}