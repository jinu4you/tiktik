/**
 * Shared utilities for security and error handling.
 */

const path = require('path');
const fs = require('fs');

/**
 * Safely parse a JSON file with error handling.
 */
function safeReadJSON(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (e) {
    console.error(`Failed to parse JSON at ${filePath}: ${e.message}`);
    process.exit(1);
  }
}

/**
 * Safely parse a JSON file, returning null if it doesn't exist.
 */
function safeReadJSONOptional(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (e) {
    console.error(`Warning: Failed to parse JSON at ${filePath}: ${e.message}`);
    return null;
  }
}

/**
 * Validate that a resolved path stays within the allowed base directory.
 */
function validatePath(userPath, baseDir) {
  const resolved = path.resolve(userPath);
  const resolvedBase = path.resolve(baseDir);
  if (!resolved.startsWith(resolvedBase + path.sep) && resolved !== resolvedBase) {
    console.error(`Path traversal blocked: "${userPath}" resolves outside of "${baseDir}"`);
    process.exit(1);
  }
  return resolved;
}

/**
 * Get API key from environment variable first, then fall back to config value.
 * Exits with error if neither is available.
 */
function getAPIKey(envVar, configValue, label) {
  const key = process.env[envVar] || configValue;
  if (!key) {
    console.error(`Missing API key for ${label}. Set ${envVar} environment variable or provide it in config.`);
    process.exit(1);
  }
  return key;
}

/**
 * Fetch wrapper that validates HTTP response status.
 */
async function safeFetch(url, options = {}, label = 'API') {
  const res = await fetch(url, options);
  if (!res.ok) {
    let errorBody = '';
    try { errorBody = await res.text(); } catch (_) {}
    throw new Error(`${label} returned HTTP ${res.status}: ${errorBody.substring(0, 500)}`);
  }
  return res.json();
}

module.exports = {
  safeReadJSON,
  safeReadJSONOptional,
  validatePath,
  getAPIKey,
  safeFetch,
};
