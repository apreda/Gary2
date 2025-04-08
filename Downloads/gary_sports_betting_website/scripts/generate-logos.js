// Create simple SVG team logos for testing
const teams = [
  { name: 'celtics', colors: ['#007A33', '#FFFFFF'] },
  { name: 'knicks', colors: ['#006BB6', '#F58426'] },
  { name: 'lakers', colors: ['#552583', '#FDB927'] },
  { name: 'thunder', colors: ['#007AC1', '#EF3B24'] },
  { name: 'warriors', colors: ['#1D428A', '#FFC72C'] },
  { name: 'suns', colors: ['#1D1160', '#E56020'] },
  { name: 'yankees', colors: ['#0C2340', '#FFFFFF'] },
  { name: 'redsox', colors: ['#BD3039', '#0C2340'] },
  { name: 'rangers', colors: ['#0038A8', '#CE1126'] },
  { name: 'islanders', colors: ['#00539B', '#F47D30'] }
];

const fs = require('fs');
const path = require('path');

teams.forEach(team => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="${team.colors[0]}" />
    <circle cx="50" cy="50" r="35" fill="${team.colors[1]}" stroke="${team.colors[0]}" stroke-width="2" />
    <text x="50" y="55" font-family="Arial" font-size="14" font-weight="bold" text-anchor="middle" fill="${team.colors[0]}">${team.name.substring(0, 3).toUpperCase()}</text>
  </svg>`;
  
  fs.writeFileSync(path.join(__dirname, 'public', 'logos', `${team.name}.svg`), svg);
  console.log(`Created logo for ${team.name}`);
});

console.log('All team logos created successfully!');
