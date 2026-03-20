# 🚀 快速部署指南

## 第一步：推送到 GitHub

```bash
cd ai-news-platform

# 初始化 git
git init
git add .
git commit -m "init: AI 每日资讯平台"

# 创建 GitHub 仓库并推送
# 在 GitHub 创建新仓库后执行：
git remote add origin https://github.com/YOUR_USERNAME/ai-news-daily.git
git branch -M main
git push -u origin main
```

---

## 第二步：部署到 Vercel

### 方式一：Vercel CLI（推荐）

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
cd ai-news-platform
vercel

# 生产环境部署
vercel --prod
```

### 方式二：Vercel 官网

1. 访问 https://vercel.com/new
2. 导入 GitHub 仓库
3. 选择 `ai-news-platform`
4. 点击 "Deploy"

**构建配置**（自动检测 Next.js，无需手动配置）

---

## 第三步：配置 GitHub Actions

1. 推送后 GitHub Actions 自动启用
2. 手动触发一次测试：
   - 进入仓库 → Actions 标签
   - 点击 "Daily AI News Collection"
   - 点击 "Run workflow"
3. 等待执行完成
4. 下载生成的图片测试

---

## 第四步：测试本地运行

```bash
cd ai-news-platform

# 安装依赖
npm install

# 本地开发
npm run dev
# 访问 http://localhost:3000

# 收集资讯（测试）
npm run collect

# 生成卡片
npm run generate-cards data/$(date +%Y-%m-%d).json

# 渲染图片
npm run render-cards data/$(date +%Y-%m-%d).json
```

---

## 第五步：发布到抖音

1. 从 GitHub Actions 下载生成的图片
2. 打开抖音 APP
3. 上传图文（参考 DOUYIN_GUIDE.md）

---

## 环境变量（可选）

如需自定义，可在 Vercel 或 GitHub Actions 中配置：

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `NEWS_SOURCES` | 自定义资讯源 | 内置默认值 |
| `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD` | 跳过 Puppeteer 下载 | `true` |

---

## 故障排查

### 问题：GitHub Actions 失败

**原因**：Puppeteer 依赖问题

**解决**：
```yaml
# 确保安装了 chromium
sudo apt-get install -y chromium-browser
```

### 问题：Vercel 构建失败

**原因**：Node 版本不兼容

**解决**：
- 检查 `package.json` 中 `engines.node`
- Vercel 默认支持 Node 18+

### 问题：资讯收集为空

**原因**：RSS 源变化或网络问题

**解决**：
- 检查 `collect-news.js` 中的 RSS 地址
- 添加更多备用资讯源

---

## 完成！✅

- 网站：https://your-project.vercel.app
- 每日自动收集：GitHub Actions 8:00 执行
- 手动发布：下载图片 → 抖音上传
