import {test, expect} from '@playwright/test';

test('Verification de la navigation sur Haker News', async ({page}) => {

    await page.goto('https://news.ycombinator.com/');

    await expect(page).toHaveTitle(/Hacker News/);

    await page.getByRole('link', {name : 'login'}).click

    await expect(page.locator('from')).toBeVisible;


});
