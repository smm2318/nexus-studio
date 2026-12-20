export type ExtensionState = 'discovered'|'validated'|'installed'|'enabled'|'disabled'|'removed';
const allowed:Record<ExtensionState,ExtensionState[]>={discovered:['validated','removed'],validated:['installed','removed'],installed:['enabled','disabled','removed'],enabled:['disabled','removed'],disabled:['enabled','removed'],removed:[]};
export function transition(state:ExtensionState,next:ExtensionState):ExtensionState { if(!allowed[state].includes(next)) throw new Error('Invalid transition'); return next; }
