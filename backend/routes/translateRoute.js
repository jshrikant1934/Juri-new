// translateRoute.js
// In your server.js/index.js add:
//   import translateRoute from './routes/translateRoute.js';
//   app.use('/api', translateRoute);

import { Router } from 'express';
import { spawn } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

const PYTHON_SCRIPT = join(__dirname, '../translation_worker.py');

// On Windows, try 'py -3.10' first, fallback to 'python'
const PYTHON_BIN = process.platform === 'win32' ? 'py' : 'python3';
const PYTHON_ARGS = process.platform === 'win32'
  ? ['-3.10', PYTHON_SCRIPT]
  : [PYTHON_SCRIPT];

router.post('/translate', async (req, res) => {
  const { texts, srcLang = 'mar_Deva', tgtLang } = req.body;

  if (!tgtLang) {
    return res.status(400).json({ error: 'tgtLang is required' });
  }

  if (srcLang === tgtLang) {
    return res.json({ translated: texts });
  }

  const payload = JSON.stringify({ texts, srcLang, tgtLang });

  try {
    const result = await runPython(payload);
    return res.json(result);
  } catch (err) {
    console.error('Translation error:', err);
    return res.status(500).json({ error: 'Translation failed', details: err.message });
  }
});

function runPython(inputJson) {
  return new Promise((resolve, reject) => {
    console.log(`Spawning: ${PYTHON_BIN} ${PYTHON_ARGS.join(' ')}`);

    const proc = spawn(PYTHON_BIN, PYTHON_ARGS);

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (chunk) => { stdout += chunk.toString(); });
    proc.stderr.on('data', (chunk) => { stderr += chunk.toString(); });

    proc.on('close', (code) => {
      console.log('Python stderr:', stderr);
      if (code !== 0) {
        return reject(new Error(stderr || `Python exited with code ${code}`));
      }
      try {
        resolve(JSON.parse(stdout));
      } catch (e) {
        reject(new Error(`Invalid JSON from Python: ${stdout}`));
      }
    });

    proc.on('error', (err) => reject(err));

    proc.stdin.write(inputJson);
    proc.stdin.end();
  });
}

export default router;