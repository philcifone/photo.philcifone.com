#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

const GALLERY_PATH = './src/gallery/gallery.yaml';

// Parse dimensions from path or title (e.g., "Above+and+Beyond_36x36.webp" -> "36x36")
function extractDimensions(text) {
  // Match patterns like: _36x36, -36x36, or 36x36 at the end
  // Can be followed by (1), .webp, etc.
  const match = text.match(/[_-]?(\d+x\d+)(?:\(\d+\))?(?:\.\w+)?$/i);
  return match ? match[1] : null;
}

// Create a description from title and dimensions
function createSizeDescription(title, dimensions) {
  if (!dimensions) return '';
  return `${title}, ${dimensions} inches`;
}

// Remove dimensions from title
function cleanTitle(title, dimensions) {
  if (!dimensions) return title;
  // Remove the dimensions and any trailing (1), (2), etc.
  return title
    .replace(new RegExp(`\\s*${dimensions}(?:\\(\\d+\\))?$`), '')
    .trim();
}

function updateGallery() {
  console.log('Reading gallery.yaml...');
  const galleryContent = fs.readFileSync(GALLERY_PATH, 'utf8');
  const gallery = yaml.load(galleryContent);

  let updatedCount = 0;

  gallery.images.forEach((image, index) => {
    const title = image.meta.title;
    const path = image.path;

    // Extract dimensions from the path/filename
    const dimensions = extractDimensions(path);

    if (dimensions) {
      // Add title and size to description
      image.meta.description = createSizeDescription(title, dimensions);

      console.log(`Updated: "${title}" -> Description: "${image.meta.description}"`);
      updatedCount++;
    }
  });

  // Write back to file
  const updatedYaml = yaml.dump(gallery, {
    indent: 2,
    lineWidth: -1, // Don't wrap lines
    noRefs: true,
  });

  fs.writeFileSync(GALLERY_PATH, updatedYaml, 'utf8');

  console.log(`\nDone! Updated ${updatedCount} images.`);
}

updateGallery();
