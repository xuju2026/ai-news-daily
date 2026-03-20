import fs from 'fs';
import path from 'path';

// 数据目录
const DATA_DIR = path.join(process.cwd(), 'data');

/**
 * 获取今日资讯
 */
export function getTodayNews() {
  const today = new Date().toISOString().slice(0, 10);
  const filePath = path.join(DATA_DIR, `${today}.json`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  return data;
}

/**
 * 获取所有历史日期列表
 */
export function getArchiveDates() {
  if (!fs.existsSync(DATA_DIR)) {
    return [];
  }
  
  const files = fs.readdirSync(DATA_DIR)
    .filter(file => file.endsWith('.json'))
    .map(file => file.replace('.json', ''))
    .sort((a, b) => b.localeCompare(a)); // 最新的在前
  
  return files;
}

/**
 * 获取指定日期的资讯
 */
export function getNewsByDate(date) {
  const filePath = path.join(DATA_DIR, `${date}.json`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  return data;
}
