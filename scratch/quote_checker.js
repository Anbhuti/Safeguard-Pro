
import fs from 'fs';

const content = fs.readFileSync('frontend/src/pages/MainDashboard.tsx', 'utf8');

function checkQuotes(text) {
    let single = 0;
    let double = 0;
    let backtick = 0;
    let lines = text.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        for (let j = 0; j < line.length; j++) {
            if (line[j] === "'" && (j === 0 || line[j-1] !== '\\')) single++;
            if (line[j] === '"' && (j === 0 || line[j-1] !== '\\')) double++;
            if (line[j] === '`' && (j === 0 || line[j-1] !== '\\')) backtick++;
        }
    }
    return { single: single % 2, double: double % 2, backtick: backtick % 2 };
}

console.log('Quote Balances (0 is good):', checkQuotes(content));
