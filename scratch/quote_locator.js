
import fs from 'fs';

const content = fs.readFileSync('frontend/src/pages/MainDashboard.tsx', 'utf8');
const lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    let single = 0;
    for (let j = 0; j < line.length; j++) {
        if (line[j] === "'" && (j === 0 || line[j-1] !== '\\')) single++;
    }
    if (single % 2 !== 0) {
        console.log(`Line ${i + 1}: ${line}`);
    }
}
