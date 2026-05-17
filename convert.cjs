const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'assets', 'photos', 'villa', '(RESUMEN CASA)');
const files = fs.readdirSync(dir).filter(f => f.startsWith('HERO') && f.endsWith('.png'));

async function convert() {
    for (const file of files) {
        const inputPath = path.join(dir, file);
        const outputPath = path.join(dir, file.replace('.png', '.webp'));
        
        console.log(`Converting ${inputPath} to ${outputPath}...`);
        await sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(outputPath);
    }
    console.log('Conversion complete!');
}

convert().catch(console.error);
