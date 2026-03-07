// screenshot-desktop ships no TypeScript types, so we declare the module manually
// to silence the "could not find declaration file" error
declare module 'screenshot-desktop';

import dotenv from 'dotenv';
import screenshot from 'screenshot-desktop';
import axios from 'axios';

dotenv.config();

const OLLAMA_URL = 'http://localhost:11434/api/generate';
const SLACK_URL = 'https://slack.com/api/users.profile.set';
const INTERVAL_MS = 10_000;
const MODEL = 'llava';
const PROMPT =
  'Describe what the user is currently doing on their screen in 5 words or less. Be specific and concise. Examples: "Writing code in VS Code", "Browsing YouTube", "Reading documentation". Just give the description, nothing else.';

async function captureScreen(): Promise<string> {
  // screenshot() returns a Buffer containing a PNG of the full screen
  const img: Buffer = await screenshot();
  // Ollama expects images as base64-encoded strings
  return img.toString('base64');
}
