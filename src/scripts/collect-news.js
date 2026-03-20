/**
 * AI 资讯收集脚本
 * 功能：从多个资讯源抓取每日 AI 新闻
 */

const fs = require('fs');
const path = require('path');

// 资讯源配置
const SOURCES = {
  // 国内
  domestic: [
    {
      name: '机器之心',
      url: 'https://www.jiqizhixin.com',
      rss: 'https://www.jiqizhixin.com/rss',
    },
    {
      name: '量子位',
      url: 'https://www.qbitai.com',
      rss: 'https://www.qbitai.com/feed',
    },
  ],
  // 国外
  international: [
    {
      name: 'TechCrunch AI',
      url: 'https://techcrunch.com/category/artificial-intelligence/',
      rss: 'https://techcrunch.com/category/artificial-intelligence/feed/',
    },
    {
      name: 'The Verge AI',
      url: 'https://www.theverge.com/ai-artificial-intelligence',
      rss: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml',
    },
    {
      name: 'AI News',
      url: 'https://artificialintelligence-news.com/',
      rss: 'https://artificialintelligence-news.com/feed/',
    },
  ],
};

// 数据存储路径
const DATA_DIR = path.join(__dirname, '../data');
const TODAY_FILE = path.join(DATA_DIR, `${getTodayDate()}.json`);

/**
 * 获取今日日期字符串 (YYYY-MM-DD)
 */
function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 从 RSS 获取资讯（简化版，实际需要使用 rss-parser 库）
 */
async function fetchFromRSS(source) {
  console.log(`📡 正在抓取：${source.name}`);
  
  // TODO: 使用 rss-parser 或 node-fetch 实现
  // 这里先返回模拟数据用于测试
  return [
    {
      id: `${source.name}-${Date.now()}`,
      title: `[${source.name}] 示例新闻标题`,
      summary: '这是一条示例新闻摘要，实际会从 RSS 中解析...',
      url: source.url,
      source: source.name,
      publishedAt: new Date().toISOString(),
      category: 'ai',
    },
  ];
}

/**
 * 去重函数
 */
function deduplicateNews(newsList) {
  const seen = new Set();
  return newsList.filter(item => {
    const key = item.title;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * 主函数
 */
async function main() {
  console.log('🤖 AI 资讯收集开始');
  console.log('📅 日期:', getTodayDate());
  
  const allNews = [];
  
  // 抓取国内资讯
  for (const source of SOURCES.domestic) {
    try {
      const news = await fetchFromRSS(source);
      allNews.push(...news);
    } catch (error) {
      console.error(`❌ 抓取 ${source.name} 失败:`, error.message);
    }
  }
  
  // 抓取国外资讯
  for (const source of SOURCES.international) {
    try {
      const news = await fetchFromRSS(source);
      allNews.push(...news);
    } catch (error) {
      console.error(`❌ 抓取 ${source.name} 失败:`, error.message);
    }
  }
  
  // 去重
  const uniqueNews = deduplicateNews(allNews);
  
  // 保存数据
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  
  const output = {
    date: getTodayDate(),
    collectedAt: new Date().toISOString(),
    total: uniqueNews.length,
    news: uniqueNews,
  };
  
  fs.writeFileSync(TODAY_FILE, JSON.stringify(output, null, 2), 'utf-8');
  
  console.log('✅ 收集完成');
  console.log(`📊 共收集 ${uniqueNews.length} 条资讯`);
  console.log(`💾 已保存到：${TODAY_FILE}`);
}

// 执行
main().catch(console.error);
