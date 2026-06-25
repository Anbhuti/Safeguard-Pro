
import fs from 'fs';

const content = fs.readFileSync('frontend/src/pages/MainDashboard.tsx', 'utf8');

let openDivs = 0;
let closeDivs = 0;
let selfDivs = 0;

// Regex to match <div but not </div
const openRegex = /<div(?!\/)[^>]*>/g;
// Regex to match </div>
const closeRegex = /<\/div>/g;
// Regex to match <div ... />
const selfRegex = /<div[^>]*\/>/g;

const opens = content.match(openRegex) || [];
const closes = content.match(closeRegex) || [];
const selfs = content.match(selfRegex) || [];

console.log('Opens:', opens.length);
console.log('Closes:', closes.length);
console.log('Self-closings:', selfs.length);

// Also check motion.div
const openMotionRegex = /<motion\.div(?!\/)[^>]*>/g;
const closeMotionRegex = /<\/motion\.div>/g;
const selfMotionRegex = /<motion\.div[^>]*\/>/g;

const opensM = content.match(openMotionRegex) || [];
const closesM = content.match(closeMotionRegex) || [];
const selfsM = content.match(selfMotionRegex) || [];

console.log('Motion Opens:', opensM.length);
console.log('Motion Closes:', closesM.length);
console.log('Motion Self-closings:', selfsM.length);
