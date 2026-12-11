const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const ARTIFACT_DIR = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\8ed93e4a-86ec-45d7-acae-3061420a9848';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  console.log('Launching Chrome for automated visual verification...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();

  // Listen for console logs and errors
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.error('[Browser Error]:', msg.text());
    } else {
      console.log('[Browser Console]:', msg.text());
    }
  });

  page.on('pageerror', (err) => {
    console.error('[Page Error]:', err.toString());
  });

  // 1. DESKTOP VERIFICATION (1440px x 900px)
  console.log('\n--- VERIFYING DESKTOP (1440x900) ---');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  console.log('Navigating to http://127.0.0.1:5173/ ...');
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded' });

  // Capture loading screen
  const loadingPath = path.join(ARTIFACT_DIR, 'desktop-loading.png');
  await page.screenshot({ path: loadingPath });
  console.log('Saved loading screen to:', loadingPath);

  // Wait for preloader to complete (wait for preloader to unmount or timeout 3.5s)
  await new Promise((r) => setTimeout(r, 3500));

  // Desktop Hero
  const heroPath = path.join(ARTIFACT_DIR, 'desktop-hero.png');
  await page.screenshot({ path: heroPath });
  console.log('Saved Desktop Hero to:', heroPath);

  // Scroll to Projects and click project card to open modal
  console.log('Testing Projects Section & Modal interaction...');
  await page.evaluate(() => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
  await new Promise((r) => setTimeout(r, 1500));

  // Click first project card
  const projectCard = await page.$('.project-card, [data-cursor="view"]');
  if (projectCard) {
    await projectCard.click();
    await new Promise((r) => setTimeout(r, 800));
    const modalPath = path.join(ARTIFACT_DIR, 'desktop-project-modal.png');
    await page.screenshot({ path: modalPath });
    console.log('Saved Project Modal to:', modalPath);

    // Close modal
    const closeBtn = await page.$('[aria-label="Close Project Modal"]');
    if (closeBtn) {
      await closeBtn.click();
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  // Scroll to Contact
  await page.evaluate(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
  await new Promise((r) => setTimeout(r, 1500));
  const contactPath = path.join(ARTIFACT_DIR, 'desktop-contact.png');
  await page.screenshot({ path: contactPath });
  console.log('Saved Desktop Contact to:', contactPath);

  // 2. MOBILE VERIFICATION (390px x 844px)
  console.log('\n--- VERIFYING MOBILE (390x844) ---');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 1200));

  const mobileHeroPath = path.join(ARTIFACT_DIR, 'mobile-hero.png');
  await page.screenshot({ path: mobileHeroPath });
  console.log('Saved Mobile Hero to:', mobileHeroPath);

  // Open mobile menu
  const menuBtn = await page.$('button[aria-label*="Toggle Navigation"]');
  if (menuBtn) {
    await menuBtn.click();
    await new Promise((r) => setTimeout(r, 600));
    const mobileMenuPath = path.join(ARTIFACT_DIR, 'mobile-menu.png');
    await page.screenshot({ path: mobileMenuPath });
    console.log('Saved Mobile Menu to:', mobileMenuPath);
    // Close mobile menu before scrolling to About
    await menuBtn.click();
    await new Promise((r) => setTimeout(r, 300));
  }

  // Mobile scroll down to cards
  await page.evaluate(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
  await new Promise((r) => setTimeout(r, 1200));

  const mobileAboutPath = path.join(ARTIFACT_DIR, 'mobile-about.png');
  await page.screenshot({ path: mobileAboutPath });
  console.log('Saved Mobile About to:', mobileAboutPath);

  console.log('\nAll verification screenshots successfully captured!');
  await browser.close();
}

run().catch((err) => {
  console.error('Verification script failed:', err);
  process.exit(1);
});
