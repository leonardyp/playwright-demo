const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 500 });
  const context = await browser.newContext();
  const page = await context.newPage();

  // 1. 打开注册页面
  await page.goto('https://example.com/register', { waitUntil: 'domcontentloaded' });

  // 2. 等待表单出现
  await page.waitForSelector('#register-form', { state: 'visible' });

  // 3. 输入基本信息
  await page.fill('#username', 'testuser');
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'Password123');

  // 4. 下拉选择国家
  await page.selectOption('#country', { label: 'China' });

  // 5. 勾选条款
  await page.check('#agree');

  // 6. 上传头像
  await page.setInputFiles('#avatar', 'avatar.png');

  // 7. 点击提交
  page.once('dialog', async dialog => {
    console.log('弹窗内容:', dialog.message());
    await dialog.accept(); // 点击确定
  });
  await page.click('button[type="submit"]');

  // 8. 等待提交完成后的跳转
  await page.waitForLoadState('networkidle');

  // 9. 断言结果（是否包含欢迎文字）
  const successText = await page.textContent('.welcome-message');
  console.log('注册结果:', successText);

  // 10. 截图保存
  await page.screenshot({ path: 'register-success.png' });

  await browser.close();
})();