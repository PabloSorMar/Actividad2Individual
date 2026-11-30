const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });

  // 1. Mobile Viewport (iPhone / Pixel)
  const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  });
  await mobilePage.goto('https://actividad2-individual.vercel.app/home', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(2500);
  await mobilePage.screenshot({ path: 'docs/images/mobile_view_pixel.png' });
  console.log('Saved mobile_view_pixel.png');

  // 2. Desktop Dark Mode
  const desktopPage = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 2
  });
  await desktopPage.goto('https://actividad2-individual.vercel.app/home', { waitUntil: 'networkidle' });
  await desktopPage.waitForTimeout(2500);
  await desktopPage.screenshot({ path: 'docs/images/desktop_grid_dark.png' });
  console.log('Saved desktop_grid_dark.png');

  // 3. Open Add Package Modal
  try {
    const addBtn = await desktopPage.$('ion-button[aria-label*="ñadir"], ion-button:has-text("Nuevo"), ion-fab-button');
    if (addBtn) {
      await addBtn.click();
      await desktopPage.waitForTimeout(1000);
      await desktopPage.screenshot({ path: 'docs/images/modal_add_package.png' });
      console.log('Saved modal_add_package.png');
      const closeBtn = await desktopPage.$('ion-modal ion-button:has-text("Cancelar"), ion-modal ion-button[color="medium"]');
      if (closeBtn) await closeBtn.click();
    }
  } catch (e) {
    console.error('Modal error:', e.message);
  }

  // 4. Desktop Light Mode
  try {
    const toggleBtn = await desktopPage.$('ion-button[aria-label*="modo"], ion-button:has(ion-icon[name*="moon"]), ion-button:has(ion-icon[name*="sunny"])');
    if (toggleBtn) {
      await toggleBtn.click();
      await desktopPage.waitForTimeout(1000);
    } else {
      await desktopPage.evaluate(() => {
        document.documentElement.classList.toggle('ion-palette-dark');
        document.body.classList.toggle('dark');
      });
    }
    await desktopPage.screenshot({ path: 'docs/images/desktop_grid_light.png' });
    console.log('Saved desktop_grid_light.png');
  } catch (e) {
    console.error('Light theme error:', e.message);
  }

  await browser.close();
  console.log('Screenshots captured successfully!');
})();
