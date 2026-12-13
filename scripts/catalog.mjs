import fs from 'node:fs';
import ts from 'typescript';

// Use the existing TypeScript compiler: no extra runtime dependencies.
const source = fs.readFileSync('data/projects.ts', 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
export const { projects, projectCategories } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`
);
