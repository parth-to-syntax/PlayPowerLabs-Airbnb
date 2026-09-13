const fs = require('fs');
const path = require('path');

const transcriptPath = '/Users/parthsrivastava/.gemini/antigravity-ide/brain/fa39da14-3355-4221-b10d-b6a6faceb5ae/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf8').trim().split('\n');

let userRequest = '';
for (let i = lines.length - 1; i >= 0; i--) {
  const line = JSON.parse(lines[i]);
  if (line.type === 'USER_INPUT' && line.content.includes('<svg')) {
    userRequest = line.content;
    break;
  }
}

if (!userRequest) {
  console.error("Could not find user request with SVGs.");
  process.exit(1);
}

const svgMatches = [...userRequest.matchAll(/<svg.*?<\/svg>/gs)];
console.log(`Found ${svgMatches.length} SVGs in prompt.`);

const names = [
  'Hairdryer', 'CleaningProducts', 'Shampoo', 'HotWater', 'ShowerGel',
  'WashingMachine', 'Hangers', 'BedLinen', 'RoomDarkeningBlinds', 'Iron', 'ClothesStorage', 'Cot',
  'TV', 'Cot2',
  'AirConditioning', 'CeilingFan',
  'SecurityCameras', 'CarbonMonoxide', 'SmokeAlarm',
  'Wifi', 'Workspace',
  'Kitchen', 'Fridge', 'Freezer', 'Microwave', 'CookingBasics', 'Crockery', 'Kettle', 'Coffee', 'WineGlasses', 'Toaster', 'Blender', 'Cooker',
  'PrivateEntrance',
  'PatioBalcony', 'OutdoorDining',
  'FreeParking', 'Pool', 'HotTub', 'Gym',
  'PetsAllowed', 'CleaningAvailable', 'LongTermStays', 'SelfCheckIn'
];

if (svgMatches.length !== names.length) {
  console.log(`Warning: expected ${names.length} SVGs, but found ${svgMatches.length}`);
}

let fileContent = `// Auto-generated SVG components\n\n`;
fileContent += `import React from 'react';\n\n`;

for (let i = 0; i < svgMatches.length; i++) {
  const name = names[i] || `Icon${i+1}`;
  let svg = svgMatches[i][0];
  // Convert style attributes to JSX style
  svg = svg.replace(/style="([^"]+)"/, (match, styleStr) => {
    const styles = styleStr.split(';').filter(s => s).reduce((acc, s) => {
      const [key, value] = s.split(':');
      const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      acc[camelKey] = value.trim();
      return acc;
    }, {});
    return `style={${JSON.stringify(styles)}}`;
  });
  // Replace fill-rule, clip-rule, etc to camelCase
  svg = svg.replace(/fill-rule/g, 'fillRule')
           .replace(/clip-rule/g, 'clipRule')
           .replace(/stroke-width/g, 'strokeWidth')
           .replace(/stroke-linecap/g, 'strokeLinecap')
           .replace(/stroke-linejoin/g, 'strokeLinejoin')
           .replace(/aria-hidden="true"/g, 'aria-hidden="true"'); // already fine
  // add className prop support
  svg = svg.replace(/<svg/, `<svg className={className}`);
  
  fileContent += `export const ${name}Icon = ({ className }) => (\n  ${svg}\n);\n\n`;
}

fs.writeFileSync(path.join(__dirname, '../src/components/icons/AmenitiesIcons.jsx'), fileContent);
console.log('Successfully generated AmenitiesIcons.jsx');
