const fs = require('fs');
const path = require('path');

const filePath = `C:\\Users\\user\\.gemini\\antigravity-ide\\brain\\96532fca-ec09-4d93-ba86-2ba8a183b452\\.system_generated\\steps\\110\\content.md`;

try {
    const data = fs.readFileSync(filePath, 'utf8');
    
    const start = 510000;
    const end = 530000;
    
    console.log(`Extracting JS chunk from index ${start} to ${end}...`);
    const chunk = data.substring(start, end);
    
    const outputPath = path.join(__dirname, 'insights_chunk.js');
    fs.writeFileSync(outputPath, chunk);
    console.log(`Chunk written to ${outputPath}.`);
    
} catch (err) {
    console.error('Error:', err);
}
