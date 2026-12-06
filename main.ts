const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The joke: perfect signal, absent coverage — bars are not bandwidth.
const text = "My Wi-Fi has full bars and zero commitment — it connects everywhere except the room I'm actually in.";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
