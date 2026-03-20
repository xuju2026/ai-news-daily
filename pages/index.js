import { getTodayNews, getArchiveDates } from '../src/lib/data';

export default function Home({ todayNews, archiveDates }) {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      color: '#ffffff',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '10px' }}>🤖 AI 每日资讯</h1>
          <p style={{ fontSize: '18px', color: '#a0a0a0' }}>AI News Daily - 国内外 AI 动态一手掌握</p>
        </header>

        {/* 今日资讯 */}
        <section style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '30px', color: '#e94560' }}>📅 今日资讯</h2>
          
          {todayNews ? (
            <div>
              <p style={{ marginBottom: '20px', color: '#a0a0a0' }}>
                {todayNews.date} · 共 {todayNews.total} 条
              </p>
              {todayNews.news.map((item, index) => (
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
                  <div style={{ color: '#e94560', fontSize: '14px', marginBottom: '8px' }}>
                    📰 {item.source}
                  </div>
                  <h3 style={{ fontSize: '20px', marginBottom: '12px', lineHeight: '1.4' }}>
                    {item.title}
                  </h3>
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
          ) : (
            <p style={{ color: '#a0a0a0' }}>今日资讯收集中...</p>
          )}
        </section>

        {/* 历史资讯 */}
        <section>
          <h2 style={{ fontSize: '28px', marginBottom: '30px', color: '#e94560' }}>📁 历史资讯</h2>
          
          {archiveDates.length > 0 ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              {archiveDates.map(date => (
                <a
                  key={date}
                  href={`/${date}`}
                  style={{
                    display: 'block',
                    padding: '16px 20px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    textDecoration: 'none',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                >
                  📅 {date}
                </a>
              ))}
            </div>
          ) : (
            <p style={{ color: '#a0a0a0' }}>暂无历史数据</p>
          )}
        </section>

        {/* Footer */}
        <footer style={{ 
          marginTop: '80px', 
          paddingTop: '40px', 
          borderTop: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'center',
          color: '#a0a0a0',
          fontSize: '14px'
        }}>
          <p>数据来源：机器之心 · 量子位 · TechCrunch · The Verge · AI News</p>
          <p style={{ marginTop: '10px' }}>© 2026 AI News Daily</p>
        </footer>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const todayNews = getTodayNews();
  const archiveDates = getArchiveDates();
  
  return {
    props: {
      todayNews: todayNews || null,
      archiveDates,
    },
    revalidate: 3600, // 每小时重新生成
  };
}
