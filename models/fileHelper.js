// models/fileHelper.js
// Low-level helper functions wrapping fs.readFile / fs.writeFile.
// Every model in this project delegates its raw JSON I/O to these two functions,
// as required by the assignment ("manually implement all read/write operations").

const fs = require('fs');
const path = require('path');

/**
 * Reads and parses a JSON file.
 * @param {string} fileName - file name inside the /data directory, e.g. "products.json"
 * @returns {Promise<Array|Object>} parsed JSON content
 **/
function readJSON(fileName) {
  const filePath = path.join(__dirname, '..', 'data', fileName);   //to find JSON file location 

  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        // If the file does not exist yet, treat it as an empty array.
        if (err.code === 'ENOENT') {
          return resolve([]);
        }
        return reject(err);
      }

      try {
        const parsed = data.trim() === '' ? [] : JSON.parse(data);
        resolve(parsed);
      } catch (parseErr) {
        reject(parseErr);
      }
    });
  });
}

/**
 * Serializes and writes JSON data to a file.
 * @param {string} fileName - file name inside the /data directory, e.g. "products.json"
 * @param {Array|Object} data - data to persist
 * @returns {Promise<void>}
 */
function writeJSON(fileName, data) {
  const filePath = path.join(__dirname, '..', 'data', fileName);
  const jsonString = JSON.stringify(data, null, 2);  //2 space for formating

  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, jsonString, 'utf8', (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

module.exports = { readJSON, writeJSON };
