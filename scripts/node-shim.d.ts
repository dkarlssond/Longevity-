// Minimal types so the doc script compiles without installing @types/node.
declare module "node:fs" {
  export function writeFileSync(path: string, data: string): void;
}
declare module "node:path" {
  export function join(...parts: string[]): string;
}
declare const process: { cwd(): string; exit(code: number): never };
declare const console: { log(...a: unknown[]): void; error(...a: unknown[]): void };
