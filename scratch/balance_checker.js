
import fs from 'fs';

const content = fs.readFileSync('frontend/src/pages/MainDashboard.tsx', 'utf8');

function checkBalance(text, open, close) {
    let balance = 0;
    let stack = [];
    let lines = text.split('\n');
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        // Ignore strings and comments for a rough check
        for (let j = 0; j < line.length; j++) {
            if (line[j] === open) {
                balance++;
                stack.push(i + 1);
            } else if (line[j] === close) {
                balance--;
                stack.pop();
            }
        }
    }
    return { balance, stack };
}

console.log('Braces {}:', checkBalance(content, '{', '}'));
console.log('Parentheses ():', checkBalance(content, '(', ')'));
console.log('JSX Tags <div:', checkBalance(content, '<div', '</div'));
