export interface DebugConfiguration { name:string; type:string; request:"launch"|"attach"; program?:string; cwd?:string; args?:string[]; }
