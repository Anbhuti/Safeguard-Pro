
import fs from 'fs';

const content = fs.readFileSync('frontend/src/pages/MainDashboard.tsx', 'utf8');

// Find all JSX tags that look like icons (Capitalized, self-closing or closed)
const tags = content.match(/<([A-Z][a-zA-Z0-9]*)/g).map(t => t.slice(1));
const uniqueTags = [...new Set(tags)];

// Find all imports from lucide-react
const lucideImports = content.match(/import \{([^}]+)\} from 'lucide-react'/);
const importedIcons = lucideImports ? lucideImports[1].split(',').map(i => i.trim().split(' as ')[1] || i.trim().split(' as ')[0] || i.trim()) : [];

const components = [
    'MapComponent', 'Dashboard', 'VoiceDetector', 'ModeBackground', 
    'AnimatePresence', 'motion', 'AreaChart', 'Area', 'XAxis', 'YAxis', 'Tooltip', 'RechartsTooltip'
];

const missing = uniqueTags.filter(t => !importedIcons.includes(t) && !components.includes(t));

console.log('Unique Tags:', uniqueTags);
console.log('Imported Icons:', importedIcons);
console.log('Possibly Missing Components:', missing);
