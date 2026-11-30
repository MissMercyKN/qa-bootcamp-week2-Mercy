import { test, expect } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

test('Flakiness drill - save message', async ({ page }) => {
  const filePath = path.join(__dirname, 'index.html');
  const fileUrl = pathToFileURL(filePath).href;

  await page.goto(fileUrl);
  await page.getByRole('button', { name: 'Save' }).click();

  // Fixed: retries automatically until #status has text 'Saved'
  await expect(page.locator('#status')).toHaveText('Saved');
});