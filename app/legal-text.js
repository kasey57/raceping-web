import fs from 'node:fs';
import path from 'node:path';

// Read a plain-text legal document from content/ at build time.
export function readLegal(name) {
  return fs.readFileSync(path.join(process.cwd(), 'content', name), 'utf8');
}
