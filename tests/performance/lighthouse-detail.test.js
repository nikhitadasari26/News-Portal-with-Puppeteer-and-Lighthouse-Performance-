import puppeteer from 'puppeteer';
import lighthouse from 'lighthouse';
import fs from 'fs';

(async () => {
  const executablePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const appUrl = 'http://localhost:4173/article/1'; 

  await page.goto(appUrl, { waitUntil: 'networkidle0' });

  const { lhr } = await lighthouse(appUrl, {
    port: (new URL(browser.wsEndpoint())).port,
    output: 'json',
    logLevel: 'info',
  });

  if (!fs.existsSync('performance-reports')) {
    fs.mkdirSync('performance-reports');
  }

  fs.writeFileSync('performance-reports/article-detail-lighthouse.json', JSON.stringify(lhr, null, 2));

  console.log(`Lighthouse score for ${appUrl}: ${lhr.categories.performance.score * 100}`);

  await browser.close();
})();
