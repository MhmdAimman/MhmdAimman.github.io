import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../src/data/portfolio.ts', import.meta.url), 'utf8');
if (!/export const contentReadiness[^\n]*= 'ready';/.test(source)) {
  console.error('Publication blocked: portfolio content is still draft. Review the biography, career dates, projects, and links; then set contentReadiness to "ready" in src/data/portfolio.ts.');
  process.exitCode = 1;
} else { console.log('Content is marked ready for publication.'); }
