import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const apiBase = process.env.NEXT_PUBLIC_EXTENSION_API_BASE || 'http://localhost:3000';

const configPath = path.resolve(process.cwd(), 'chrome-extension/popup/config.js');
const configContent = `// Generated file - do not edit manually\nexport const API_BASE = '${apiBase}';\n`;

try {
  fs.writeFileSync(configPath, configContent);
  console.log(`✅ Extension config generated with API_BASE: ${apiBase}`);
} catch (error) {
  console.error('❌ Failed to generate extension config:', error);
}
