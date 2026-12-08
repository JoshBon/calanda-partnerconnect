import {defineConfig} from '@playwright/test';

// Läuft gegen den gebauten Stand (vite preview), so wie am Pitch-Tag offline.
// Standard: mitgeliefertes Chromium. Andere Browser: PW_CHANNELS=chrome,msedge npm run test:e2e
const channels = process.env.PW_CHANNELS?.split(',');
export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  expect: {timeout: 10_000},
  workers: 1,
  use: {baseURL: 'http://127.0.0.1:4175', headless: true, viewport: {width: 1366, height: 768}, reducedMotion: 'reduce', screenshot: 'only-on-failure'},
  projects: channels
    ? channels.map(c => ({name: c === 'msedge' ? 'edge' : c, use: {channel: c}}))
    : [{name: 'chromium'}],
  webServer: {command: 'npm run build && npx vite preview --host 127.0.0.1 --port 4175 --strictPort', url: 'http://127.0.0.1:4175', reuseExistingServer: false, timeout: 120_000},
});
