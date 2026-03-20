/**
 * 使用 Puppeteer 将 HTML 卡片渲染为图片
 * 用法：node src/scripts/render-cards.js <data-file.json>
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

/**
 * 主函数
 */
async function main() {
  const dataFile = process.argv[2];
  
  if (!dataFile) {
    console.error('❌ 请提供数据文件路径');
    console.error('用法：node render-cards.js <data-file.json>');
    process.exit(1);
  }
  
  console.log('🖼️ 图片渲染开始');
  console.log('📁 数据文件:', dataFile);
  
  // 读取数据
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
  const date = data.date;
  const newsList = data.news;
  
  // HTML 目录
  const htmlDir = path.join(__dirname, `../public/cards/${date}`);
  const outputDir = path.join(__dirname, `../public/cards/${date}/images`);
  
  if (!fs.existsSync(htmlDir)) {
    console.error(`❌ HTML 目录不存在：${htmlDir}`);
    process.exit(1);
  }
  
  fs.mkdirSync(outputDir, { recursive: true });
  
  // 启动浏览器
  console.log('🌐 启动浏览器...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920 });
  
  // 获取所有 HTML 文件
  const htmlFiles = fs.readdirSync(htmlDir)
    .filter(file => file.endsWith('.html'))
    .sort();
  
  console.log(`📄 找到 ${htmlFiles.length} 个 HTML 文件`);
  
  // 逐个渲染
  for (const htmlFile of htmlFiles) {
    const htmlPath = path.join(htmlDir, htmlFile);
    const imageName = htmlFile.replace('.html', '.png');
    const imagePath = path.join(outputDir, imageName);
    
    console.log(`📷 渲染：${htmlFile}`);
    
    // 读取 HTML 并导航
    const html = fs.readFileSync(htmlPath, 'utf-8');
    await page.setContent(html);
    
    // 等待渲染完成
    await page.waitForTimeout(500);
    
    // 截图
    await page.screenshot({
      path: imagePath,
      fullPage: true,
      type: 'png',
    });
    
    console.log(`✅ 已保存：${imageName}`);
  }
  
  await browser.close();
  
  console.log('\n✅ 渲染完成');
  console.log(`💾 输出目录：${outputDir}`);
  console.log(`📊 共生成 ${htmlFiles.length} 张图片`);
  console.log('\n📱 下一步：将图片上传到抖音');
}

main().catch(console.error);
