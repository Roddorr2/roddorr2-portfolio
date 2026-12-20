import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const mozAppData = join(tmpdir(), 'pw-moz-app-data');
const mozLocalAppData = join(tmpdir(), 'pw-moz-local-app-data');
mkdirSync(mozAppData, { recursive: true });
mkdirSync(mozLocalAppData, { recursive: true });

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}-{platform}{ext}',
  use: {
    baseURL: 'http://127.0.0.1:4399',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.spec\.ts/,
    },
    {
      name: 'desktop-firefox',
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: {
          env: {
            ...process.env,
            MOZ_APP_DATA: mozAppData,
            MOZ_LOCAL_APP_DATA: mozLocalAppData,
          },
        },
      },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'desktop-safari',
      use: { ...devices['Desktop Safari'] },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'iphone-se',
      use: { ...devices['iPhone SE'] },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'iphone-large',
      use: { ...devices['iPhone 15 Pro Max'] },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'pixel-android',
      use: { ...devices['Pixel 7'] },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'ipad-portrait',
      use: { ...devices['iPad (gen 7)'] },
      testMatch: /responsive\.spec\.ts/,
    },
    {
      name: 'ipad-landscape',
      use: { ...devices['iPad (gen 7) landscape'] },
      testMatch: /responsive\.spec\.ts/,
    },
  ],
  webServer: {
    command:
      'ASTRO_TELEMETRY_DISABLED=1 npx astro preview --ignore-lock --host 127.0.0.1 --port 4399',
    url: 'http://127.0.0.1:4399',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
