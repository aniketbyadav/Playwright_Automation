import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';

test('test', async ({ page }) => {


    const Login = new LoginPage(page)

    await page.context().grantPermissions(['geolocation']);
    await page.context().setGeolocation({ latitude: 43.6532, longitude: -79.3832 });
    await Login.gotoLoginPage()
    await Login.login('aniket.yadav@homehardware.ca', 'Aniket@101010')
    //await page.pause();

    });