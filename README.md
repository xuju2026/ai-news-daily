# AI 每日资讯平台

自动收集 AI 资讯并发布到抖音的图文卡片。

## 功能

- ✅ 自动抓取国内外 AI 资讯（机器之心、量子位、TechCrunch 等）
- ✅ 生成抖音图文卡片格式
- ✅ 网站展示
- ✅ 半自动发布流程

## 快速开始

### 1. 安装依赖

```bash
npm install rss-parser puppeteer
```

### 2. 收集资讯

```bash
node src/scripts/collect-news.js
```

### 3. 生成图文卡片

```bash
node src/scripts/generate-cards.js data/2026-03-20.json
```

### 4. 转换为图片（使用 Puppeteer）

```bash
node src/scripts/render-cards.js data/2026-03-20.json
```

### 5. 发布到抖音

手动上传生成的图片到抖音 APP

## 目录结构

```
ai-news-platform/
├── src/
│   ├── scripts/
│   │   ├── collect-news.js      # 资讯收集
│   │   ├── generate-cards.js    # 卡片生成
│   │   └── render-cards.js      # 图片渲染
│   ├── lib/
│   └── components/
├── public/
│   ├── cards/                   # 生成的卡片
│   └── index.html               # 网站
├── data/                        # 收集的资讯数据
└── package.json
```

## 定时任务

使用 GitHub Actions 或 cron 每日执行：

```bash
# 每日 8:00 执行
0 8 * * * cd /path/to/ai-news-platform && node src/scripts/collect-news.js
```

## 抖音发布流程

1. 运行脚本生成图片
2. 打开抖音 APP
3. 选择「上传图文」
4. 选择生成的图片（按顺序）
5. 添加标题和话题标签
6. 发布

## 推荐话题标签

```
#AI #人工智能 #科技资讯 #AI 每日资讯 #机器学习 #深度学习 #大模型
```

## License

MIT
