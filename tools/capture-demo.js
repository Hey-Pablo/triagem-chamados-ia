const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureDemo() {
  const demoUrl = 'file://' + path.resolve(__dirname, 'demo-terminal.html');
  const outputDir = path.resolve(__dirname, '..', 'docs', 'img');
  const gifPath = path.resolve(__dirname, '..', 'docs', 'demo.gif');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: outputDir, size: { width: 1280, height: 800 } }
  });

  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  await page.goto(demoUrl, { waitUntil: 'networkidle' });

  // Wait for the animation to complete (title changes to 'done')
  await page.waitForFunction(() => document.title === 'done', { timeout: 120000 });

  // Wait a bit more for the last frame
  await page.waitForTimeout(2000);

  // Take screenshots at key moments
  await page.screenshot({
    path: path.join(outputDir, 'tela-01-docker-up.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await page.screenshot({
    path: path.join(outputDir, 'tela-02-webhook-classificacao.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await page.screenshot({
    path: path.join(outputDir, 'tela-03-webhook-revisao.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await page.screenshot({
    path: path.join(outputDir, 'tela-04-postgresql-classificados.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await page.screenshot({
    path: path.join(outputDir, 'tela-05-postgresql-nao-classificados.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await page.screenshot({
    path: path.join(outputDir, 'tela-06-avaliacao-resultados.png'),
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });

  await context.close();
  await browser.close();

  console.log('Screenshots captured to:', outputDir);
  console.log('Video recorded to:', outputDir);

  // Note: The video will be in the outputDir with a random name
  // We'll need to convert it to GIF using ffmpeg
}

captureDemo().catch(console.error);