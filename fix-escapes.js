const fs = require('fs');

function fixFile(path) {
  let content = fs.readFileSync(path, 'utf8');
  // Replace \` with ` and \${ with ${
  let fixed = '';
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\\' && i + 1 < content.length && content[i + 1] === '`') {
      // Skip the backslash, keep the backtick
      continue;
    }
    if (content[i] === '\\' && i + 1 < content.length && content[i + 1] === '$') {
      // Skip the backslash, keep the dollar sign
      continue;
    }
    fixed += content[i];
  }
  fs.writeFileSync(path, fixed);
  console.log('Fixed: ' + path);
}

// Fix all files that might have escaped backticks
const files = [
  'src/app/admin/checkin/page.tsx',
  'src/app/admin/doorprize/page.tsx',
  'src/app/admin/households/page.tsx',
  'src/app/admin/participants/page.tsx',
  'src/components/slot-machine.tsx',
  'src/components/dashboard-client.tsx',
  'src/components/landing-client.tsx',
  'src/app/register/page.tsx',
  'src/components/success-client.tsx',
  'src/app/admin/export/page.tsx',
];

files.forEach(f => {
  try {
    fixFile(f);
  } catch(e) {
    console.log('Skip: ' + f + ' - ' + e.message);
  }
});
