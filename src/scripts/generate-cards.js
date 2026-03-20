/**
 * 图文卡片生成脚本
 * 功能：将资讯转换为抖音图文卡片格式
 */

const fs = require('fs');
const path = require('path');

// 卡片模板配置
const CARD_TEMPLATE = {
  width: 1080,
  height: 1920,
  backgroundColor: '#1a1a2e',
  titleColor: '#ffffff',
  summaryColor: '#e0e0e0',
  accentColor: '#0f3460',
};

/**
 * 生成单条资讯的图文卡片（HTML 版本，用于 Puppeteer 渲染）
 */
function generateCardHTML(news, index, total) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      width: 1080px;
      height: 1920px;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      padding: 80px;
      display: flex;
      flex-direction: column;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 60px;
      padding-bottom: 40px;
      border-bottom: 3px solid #e94560;
    }
    .logo {
      font-size: 48px;
      font-weight: bold;
      color: #e94560;
    }
    .date {
      font-size: 32px;
      color: #a0a0a0;
    }
    .index {
      font-size: 40px;
      color: #ffffff;
      background: #e94560;
      padding: 20px 40px;
      border-radius: 20px;
    }
    .content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .source {
      font-size: 28px;
      color: #e94560;
      margin-bottom: 30px;
    }
    .title {
      font-size: 56px;
      font-weight: bold;
      color: #ffffff;
      line-height: 1.4;
      margin-bottom: 50px;
    }
    .summary {
      font-size: 36px;
      color: #e0e0e0;
      line-height: 1.8;
      background: rgba(255,255,255,0.05);
      padding: 40px;
      border-radius: 20px;
      border-left: 8px solid #e94560;
    }
    .footer {
      margin-top: 60px;
      padding-top: 40px;
      border-top: 2px solid rgba(255,255,255,0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .url {
      font-size: 28px;
      color: #a0a0a0;
      max-width: 70%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .progress {
      font-size: 32px;
      color: #a0a0a0;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">🤖 AI 每日资讯</div>
    <div class="date">${news.date}</div>
  </div>
  
  <div class="index">${index + 1} / ${total}</div>
  
  <div class="content">
    <div class="source">📰 ${news.source}</div>
    <div class="title">${news.title}</div>
    <div class="summary">${news.summary}</div>
  </div>
  
  <div class="footer">
    <div class="url">🔗 ${news.url}</div>
    <div class="progress">AI News Daily</div>
  </div>
</body>
</html>
  `;
}

/**
 * 生成每日汇总卡片
 */
function generateSummaryCardHTML(date, total) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      width: 1080px;
      height: 1920px;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 80px;
      text-align: center;
    }
    .emoji {
      font-size: 200px;
      margin-bottom: 60px;
    }
    .title {
      font-size: 80px;
      font-weight: bold;
      color: #ffffff;
      margin-bottom: 40px;
    }
    .date {
      font-size: 48px;
      color: #e94560;
      margin-bottom: 80px;
    }
    .stats {
      background: rgba(255,255,255,0.1);
      padding: 60px 80px;
      border-radius: 30px;
      margin-bottom: 80px;
    }
    .stats-number {
      font-size: 120px;
      font-weight: bold;
      color: #e94560;
    }
    .stats-label {
      font-size: 40px;
      color: #a0a0a0;
      margin-top: 20px;
    }
    .footer {
      font-size: 36px;
      color: #a0a0a0;
    }
  </style>
</head>
<body>
  <div class="emoji">🤖</div>
  <div class="title">AI 每日资讯</div>
  <div class="date">${date}</div>
  
  <div class="stats">
    <div class="stats-number">${total}</div>
    <div class="stats-label">条精选资讯</div>
  </div>
  
  <div class="footer">
    国内外 AI 动态 · 一手掌握
  </div>
</body>
</html>
  `;
}

/**
 * 主函数
 */
async function main() {
  const dataFile = process.argv[2];
  
  if (!dataFile) {
    console.error('❌ 请提供数据文件路径');
    console.error('用法：node generate-cards.js <data-file.json>');
    process.exit(1);
  }
  
  console.log('🎨 图文卡片生成开始');
  console.log('📁 数据文件:', dataFile);
  
  // 读取数据
  const data = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
  const date = data.date;
  const newsList = data.news;
  
  console.log(`📊 共 ${newsList.length} 条资讯`);
  
  // 创建输出目录
  const outputDir = path.join(__dirname, `../public/cards/${date}`);
  fs.mkdirSync(outputDir, { recursive: true });
  
  // 生成汇总卡片
  const summaryHTML = generateSummaryCardHTML(date, newsList.length);
  fs.writeFileSync(path.join(outputDir, '00-summary.html'), summaryHTML, 'utf-8');
  console.log('✅ 汇总卡片已生成');
  
  // 生成每条资讯的卡片
  for (let i = 0; i < newsList.length; i++) {
    const news = newsList[i];
    const html = generateCardHTML({ ...news, date }, i, newsList.length);
    const filename = String(i + 1).padStart(3, '0');
    fs.writeFileSync(path.join(outputDir, `${filename}-${news.id.slice(0, 20)}.html`), html, 'utf-8');
  }
  
  console.log(`✅ 已生成 ${newsList.length} 条资讯卡片`);
  console.log(`💾 输出目录：${outputDir}`);
  console.log('\n📝 下一步：使用 Puppeteer 将 HTML 转换为图片');
}

main().catch(console.error);
