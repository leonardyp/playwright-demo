const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 500 });
  const context = await browser.newContext({
    recordVideo: { dir: 'videos/' }
  });
  const page = await context.newPage();
  
  await page.goto('https://example.com');
  await page.waitForLoadState('networkidle');

  // 重点1：必须await等待上下文关闭完成（视频写入磁盘）
  await context.close();
  // 重点2：关闭浏览器
  await browser.close();
})();
