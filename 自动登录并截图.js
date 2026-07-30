const { chromium } = require('playwright');

(async () => {
  // 1. 启动浏览器，并创建一个新页面
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // 2. 导航到登录页面
  await page.goto('http://10.232.55.55:3000/');
  console.log(`当前页面标题：${await page.title()}`);

  // 4. 点击登录按钮
  // 使用 .getByRole() 是一种更健壮的定位方式
  await page.getByRole('button', { name: '登录' }).click();

    // 3. 元素定位和输入
  // 定位用户名输入框，并输入用户名
  await page.locator('#_r_j_-form-item').fill('admin');
  // 定位密码输入框，并输入密码
  await page.locator('#_r_l_-form-item').fill('12345678');
  await page.locator('#base-ui-_r_n_').click()
  await page.locator('#root > div.relative.grid.h-svh.max-w-none > div > div > div > form > button').click()
  // 5. 等待页面导航完成，确保登录成功
  await page.waitForURL('http://10.232.55.55:3000/dashboard/overview',{waitUntil:'networkidle'});

  // 6. 截图保存，确认登录状态
  await page.screenshot({ path: 'login.png' });
  console.log('登录成功，并已截图');

  // 7. 关闭浏览器
  await browser.close();
})();