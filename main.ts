import * as fs from 'fs';
const s = fs.readFileSync(process.argv[2], 'utf8');
if (s) { const body = s.endsWith('\n') ? s.slice(0, -1) : s; process.stdout.write(body.split('\n').reverse().join('\n') + '\n'); }
