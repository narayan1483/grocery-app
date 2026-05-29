const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');

/**
 * Reads a JSON file/collection.
 * @param {string} table - Name of the collection (e.g. 'products', 'carts', 'orders')
 * @returns {Promise<Array>} The parsed JSON array
 */
async function read(table) {
  const filePath = path.join(DATA_DIR, `${table}.json`);
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error(`Error reading database table "${table}":`, error);
    throw error;
  }
}

/**
 * Writes data atomically to a JSON file/collection using a temporary file.
 * Prevents file truncation and corruption during concurrent writes.
 * @param {string} table - Name of the collection
 * @param {Array} data - The array data to save
 * @returns {Promise<boolean>} True if successful
 */
async function write(table, data) {
  const filePath = path.join(DATA_DIR, `${table}.json`);
  const tempPath = `${filePath}.tmp`;
  try {
    const content = JSON.stringify(data, null, 2);
    // Write to a temporary file
    await fs.writeFile(tempPath, content, 'utf8');
    // Rename temp file to target file (atomic operation on OS level)
    await fs.rename(tempPath, filePath);
    return true;
  } catch (error) {
    console.error(`Error writing database table "${table}":`, error);
    try {
      await fs.unlink(tempPath);
    } catch (_) {
      // Ignore if temp file doesn't exist
    }
    throw error;
  }
}

module.exports = {
  read,
  write
};
