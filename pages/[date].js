import { getNewsByDate, getArchiveDates } from '../../src/lib/data';
import Link from 'next/link';

export default function DatePage({ newsData }) {
  if (!newsData) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <p>暂无该日期的资讯</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      color: '#ffffff',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ marginBottom: '40px' }}>
          <Link href="/" style={{ color: '#e94560', textDecoration: 'none', fontSize: '16px' }}>
            ← 返回首页
          </Link>
          <h1 style={{ fontSize: '36px', marginTop: '20px' }}>📅 {newsData.date}</h1>
          <p style={{ color: '#a0a0a0', marginTop: '10px' }}>共 {newsData.total} 条资讯</p>
        </header>

        {/* 资讯列表 */}
        <div>
          {newsData.news.map((item, index) => (
            <article 
              key={item.id}
              style={{
                background: 'rgba(255,255,255,0.05)',
                padding: '24px',
                marginBottom: '20px',
                borderRadius: '12px',
                borderLeft: '4px solid #e94560'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#e94560', fontSize: '14px' }}>📰 {item.source}</span>
                <span style={{ color: '#666', fontSize: '14px' }}>#{index + 1}</span>
              </div>
              <h2 style={{ fontSize: '22px', marginBottom: '12px', lineHeight: '1.4' }}>
                {item.title}
              </h2>
              <p style={{ color: '#e0e0e0', lineHeight: '1.6', marginBottom: '16px' }}>
                {item.summary}
              </p>
              <a 
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#4dabf7', textDecoration: 'none', fontSize: '14px' }}
              >
                阅读原文 →
              </a>
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer style={{ 
          marginTop: '60px', 
          paddingTop: '40px', 
          borderTop: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'center',
          color: '#a0a0a0',
          fontSize: '14px'
        }}>
          <Link href="/" style={{ color: '#e94560', textDecoration: 'none' }}>
            ← 返回首页
          </Link>
        </footer>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const dates = getArchiveDates();
  
  return {
    paths: dates.map(date => ({
      params: { date }
    })),
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  const newsData = getNewsByDate(params.date);
  
  return {
    props: {
      newsData: newsData || null,
    },
    revalidate: 3600,
  };
}
