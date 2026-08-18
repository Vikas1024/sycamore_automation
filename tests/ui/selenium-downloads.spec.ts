import { test, expect } from '@playwright/test';
import readline from 'node:readline';
import fs from 'node:fs';

const SUPPORTED_LANGUAGES = [
  'Ruby',
  'Python',
  '.NET/C#',
  'JavaScript'
];

function normalizeText(value: string): string {
  const normalizedValue = value.trim().replace(/\s+/g, ' ');

  if (!normalizedValue) {
    throw new Error('Language cannot be empty.');
  }

  return normalizedValue;
}

function buildDownloadLinkXpath(language: string): string {
  return `//div/p[contains(normalize-space(.),'${language}')]/following-sibling::p[1]/a`;
}

async function askUser(question: string): Promise<string> {
  const terminal = fs.createReadStream('/dev/tty');

  const rl = readline.createInterface({
    input: terminal,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      terminal.close();

      resolve(answer);
    });
  });
}

test('download Selenium language binding', async ({ page }) => {

  await page.goto('https://www.selenium.dev/downloads/', {
    waitUntil: 'domcontentloaded'
  });

  console.log('\nSelenium Downloads page opened.');

  const rawLanguage = await askUser(
    `Enter language (${SUPPORTED_LANGUAGES.join(', ')}): `
  );

  const language = normalizeText(rawLanguage);

  if (!SUPPORTED_LANGUAGES.includes(language)) {
    throw new Error(
      `Unsupported language "${language}". ` +
      `Supported values: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
  }

  const xpath = buildDownloadLinkXpath(language);

  console.log(`Selected language: ${language}`);
  console.log(`Dynamic XPath: ${xpath}`);

  const link = page.locator(`xpath=${xpath}`);

  await expect(link).toBeVisible({
    timeout: 15000
  });

  await link.click();

  console.log(`Clicked ${language} download link successfully.`);
});