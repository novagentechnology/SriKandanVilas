const fs = require('fs');

const html = fs.readFileSync('scratch_drive.html', 'utf8');

// Search for each <tr> or elements with data-id
const rowRegex = /<tr[^>]+data-id="([^"]+)"[^>]*>([\s\S]*?)<\/tr>/g;
let rowMatch;
const files = [];

while ((rowMatch = rowRegex.exec(html)) !== null) {
  const id = rowMatch[1];
  const rowContent = rowMatch[2];
  
  // Extract filename from rowContent
  const nameMatch = rowContent.match(/aria-label="([^"]+)"/) || 
                    rowContent.match(/>([^<]+\.(?:jpg|jpeg|png|webp|avif|heic))</i) ||
                    rowContent.match(/title="([^"]+)"/);
  
  let name = nameMatch ? nameMatch[1] : '';
  // Clean up aria-label if it has extra text like "Image story_dosa.jpg"
  name = name.replace(/^Image\s+/i, '').trim();
  
  files.push({ id, name, raw: rowContent.substring(0, 300) });
}

console.log('Total files extracted via table rows:', files.length);
files.forEach(f => {
  console.log(`- ${f.name} -> ID: ${f.id} -> https://drive.google.com/file/d/${f.id}/view?usp=sharing`);
});

// Save to JSON for mapping
fs.writeFileSync('drive_files_map.json', JSON.stringify(files, null, 2));
