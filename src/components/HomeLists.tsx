type Topic = { no: string; name: string; hint: string; url: string; ready: boolean };

/** 首頁九宮格主題目錄 */
export function TopicGrid({ topics }: { topics: Topic[] }) {
  return (
    <div className="grid3" id="hg-topics">
      {topics.map((t) => {
        const inner = (
          <>
            <div className="slot">
              <img loading="lazy" decoding="async" src={`/wp-content/uploads/2026/12/healthergo-topic-${t.no}.webp`} alt={`主題插圖：${t.name}`} width="1200" height="900" />
            </div>
            <span style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 20 }}>
              <span className="it" style={{ fontSize: 32, lineHeight: 1, color: '#F0871E' }}>{t.no}</span>
              <span className="serif" style={{ fontSize: 21 }}>{t.name}</span>
            </span>
            <span className="muted" style={{ display: 'block', marginTop: 6, fontSize: 14 }}>{t.hint}</span>
          </>
        );
        return t.ready ? (
          <a key={t.no} href={t.url} className="hgcard rv" style={{ display: 'block', padding: '20px 20px 28px' }}>
            {inner}
            <span style={{ display: 'block', marginTop: 16, fontSize: 14, color: '#A6520B' }}>閱讀這個主題 →</span>
          </a>
        ) : (
          <div key={t.no} className="hgcard rv" style={{ display: 'block', padding: '20px 20px 28px', opacity: 0.75 }}>
            {inner}
            <span style={{ display: 'inline-block', marginTop: 16, fontSize: 13, padding: '2px 10px', borderRadius: 999, background: '#F3EBDA', color: '#6B5D52' }}>文章準備中</span>
          </div>
        );
      })}
    </div>
  );
}

/** 首頁最新衛教文章 */
export function LatestPosts({ posts }: { posts: { url: string; date: string; topic: string; title: string }[] }) {
  return (
    <div id="hg-latest">
      {posts.map((p) => (
        <a key={p.url} href={p.url} className="hgrow flex" style={{ gap: '8px 32px', alignItems: 'baseline', padding: '24px 0', borderTop: '1px solid #E8DDCB' }}>
          <span className="muted" style={{ flex: '0 0 110px', fontSize: 14 }}>{p.date}</span>
          <span style={{ flex: '0 0 160px', fontSize: 14, color: '#A6520B' }}>{p.topic}</span>
          <span className="t serif" style={{ flex: '1 1 360px', minWidth: 0, fontSize: 20, fontWeight: 400 }}>{p.title}</span>
        </a>
      ))}
    </div>
  );
}
