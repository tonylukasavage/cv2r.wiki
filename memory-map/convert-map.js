const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, 'memory-map.txt'), 'utf8');
const lines = raw.split(/\r?\n/);

function isDetail(line) {
  return /^[\s\t]/.test(line);
}

// FIRST PASS: convert raw text to json
const json = [];
let line;
for (let i = 0; i < lines.length; i++) {
  line = lines[i];
  const parts = line.split(/\s+\-\s+/, 2);
  while (isDetail(lines[i + 1])) {
    parts[2] = parts[2] || [];
    i++;
    line = lines[i].replace(/^[\s\t]+/, '');
    const detailParts = line.split(/\s+\-\s+/, 2);
    parts[2].push(detailParts);
  }
  json.push(parts);
};

// SECOND PASS: convert json to html
let html = `
<table>
  <tbody>
    <tr>
      <th>Address(es)</th>
      <th>Description</th>
      <th>Details</th>
    </tr>`;

json.forEach(elem => {
  const [ addr, desc, details ] = elem;
  html += `
    <tr>
      <td>${addr}</td>
      <td>${desc}</td>`;
  if (details) {
    html += `
      <td>
        <ul>`;
    details.forEach(detail => {
      html += `
          <li>${detail.join(' - ')}</li>`;
    });
    html += `
        </ul>
      </td>`;
  } else {
    html += `
      <td>&nbsp;</td>`;
  }

  html += `
    </tr>`;
});

html += `
  </tbody>
</table>`;

fs.writeFileSync(path.join(__dirname, '..', 'Memory-Map.md'), html);