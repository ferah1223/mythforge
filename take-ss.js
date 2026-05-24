const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });

  const dir = '/home/shinya/mythforge/public';

  // SS 1: Adventure page (main game)
  console.log('SS 1: Adventure page...');
  const p1 = await context.newPage();
  await p1.goto('http://localhost:3458', { waitUntil: 'networkidle', timeout: 30000 });
  await p1.waitForTimeout(4000);
  await p1.screenshot({ path: path.join(dir, 'ss-adventure.png') });
  console.log('Done');

  // SS 2: Agents page
  console.log('SS 2: Agents page...');
  const p2 = await context.newPage();
  await p2.goto('http://localhost:3458/agents', { waitUntil: 'networkidle', timeout: 30000 });
  await p2.waitForTimeout(3000);
  await p2.screenshot({ path: path.join(dir, 'ss-agents.png') });
  console.log('Done');

  // SS 3: Lore page
  console.log('SS 3: Lore page...');
  const p3 = await context.newPage();
  await p3.goto('http://localhost:3458/lore', { waitUntil: 'networkidle', timeout: 30000 });
  await p3.waitForTimeout(3000);
  await p3.screenshot({ path: path.join(dir, 'ss-lore.png') });
  console.log('Done');

  // SS 4: World page
  console.log('SS 4: World page...');
  const p4 = await context.newPage();
  await p4.goto('http://localhost:3458/world', { waitUntil: 'networkidle', timeout: 30000 });
  await p4.waitForTimeout(3000);
  await p4.screenshot({ path: path.join(dir, 'ss-world.png') });
  console.log('Done');

  // SS 5: GitHub repo
  console.log('SS 5: GitHub repo...');
  const p5 = await context.newPage();
  await p5.goto('https://github.com/ferah1223/mythforge', { waitUntil: 'networkidle', timeout: 30000 });
  await p5.waitForTimeout(3000);
  await p5.screenshot({ path: path.join(dir, 'ss-github.png') });
  console.log('Done');

  await browser.close();
  console.log('All 5 screenshots taken!');
})();
