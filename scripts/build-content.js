import fs from 'fs';
import path from 'path';

const KNOWLEDGE_DIR = './knowledge';
const IMAGES_DIR = './public/images';
const OUTPUT_FILE = './src/data/content.json';

function getFiles(dir, files = []) {
  const fileList = fs.readdirSync(dir);
  for (const file of fileList) {
    const name = path.join(dir, file);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files);
    } else {
      files.push(name);
    }
  }
  return files;
}

function parseMarkdown(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const frontmatter = {};
  let body = [];
  let inFrontmatter = false;

  for (const line of lines) {
    if (line.trim() === '---') {
      inFrontmatter = !inFrontmatter;
      continue;
    }
    if (inFrontmatter) {
      const [key, ...values] = line.split(':');
      if (key && values.length) {
        frontmatter[key.trim()] = values.join(':').trim();
      }
    } else {
      body.push(line);
    }
  }

  return {
    ...frontmatter,
    body: body.join('\n').trim(),
    id: path.basename(filePath, '.md'),
    category: path.basename(path.dirname(filePath))
  };
}

function buildContent() {
  const mdFiles = getFiles(KNOWLEDGE_DIR).filter(f => f.endsWith('.md'));
  const content = mdFiles.map(parseMarkdown);

  // Group images
  const imageFolders = fs.readdirSync(IMAGES_DIR);
  const images = {};
  for (const folder of imageFolders) {
    const folderPath = path.join(IMAGES_DIR, folder);
    if (fs.statSync(folderPath).isDirectory()) {
      images[folder] = fs.readdirSync(folderPath)
        .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
        .map(f => `/images/${folder}/${f}`);
    }
  }

  // Final structure
  const data = {
    articles: content,
    images: images,
    lastUpdate: new Date().toISOString()
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(data, null, 2));
  console.log(`Content built successfully: ${OUTPUT_FILE}`);
}

buildContent();
