const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.js'));

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('window.history.back()')) {
    content = content.replace(/window\.history\.back\(\)/g, 'window.goBack()');
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
});
