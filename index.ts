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

// Captures the screen and returns a base64 encoded PNG
async function captureScreen(): Promise<string> {
  const img: Buffer = await screenshot();
  return img.toString('base64');
}

// Sends a screenshot to the local ollama vision model and returns a short description
async function describeScreen(imageBase64: string): Promise<string> {
  const response = await axios.post(OLLAMA_URL, {
    model: MODEL,
    prompt: PROMPT,
    images: [imageBase64],
    stream: false,
  });
  return (response.data.response as string).trim();
}

// Update user's Slack status with the given text
async function updateSlackStatus(statusText: string): Promise<void> {
  await axios.post(
    SLACK_URL,
    {
      profile: {
        status_text: statusText,
        status_emoji: ':eyes:',
        status_expiration: 0,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${process.env['SLACK_TOKEN']}`,
        'Content-Type': 'application/json',
      },
    }
  );
}

async function runCycle(): Promise<void> {
  try {
    console.log('(1/3) capturing screen');
    const img = await captureScreen();

    console.log('(2/3) describing screen');
    const desc = await describeScreen(img);

    console.log(`(3/3) updating slack status: "${desc}"`);
    await updateSlackStatus(desc);
  } catch (err) {
    console.error('cycle failed:', err);
  }
}

// Runs a cycle immediately then waits INTERVAL_MS before running the next one.
// Uses recursive setTimeout instead of setInterval so cycles never overlap
async function loop(): Promise<void> {
  await runCycle();
  setTimeout(loop, INTERVAL_MS);
}

loop();
