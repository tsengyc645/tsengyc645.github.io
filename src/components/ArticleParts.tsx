/** 文章開頭的重點摘要 */
export function Summary({ items }: { items: string[] }) {
  return (
    <div className="hg-tldr" style={{ background: '#FFF4D6', border: '1px solid rgba(249,188,20,.55)', borderRadius: 16, padding: '16px 22px 14px', margin: '0 0 28px' }}>
      <span style={{ display: 'inline-block', margin: '0 0 10px', padding: '3px 12px', borderRadius: 999, background: '#FBDDB3', color: '#A6520B', fontSize: 13, fontWeight: 700, letterSpacing: '.1em' }}>重點摘要</span>
      <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8, color: '#4A3F38' }}>
        {items.map((html) => <li key={html} dangerouslySetInnerHTML={{ __html: html }} />)}
      </ul>
    </div>
  );
}

/** 文末的諮詢邀請：衛教文章與治療師職涯文章用不同文案 */
export function CallToAction({ kind }: { kind: 'ergo' | 'career' }) {
  return (
    <div className="hg-cta">
      <p className="hg-k">Next step</p>
      <p className="hg-t">{kind === 'career' ? '想聊聊你的物理治療職涯？' : '想調整你的工作環境？'}</p>
      <a className="hg-btn" href="/#services">{kind === 'career' ? '預約職涯諮詢' : '預約人因線上諮詢'}</a>
      {kind === 'ergo' && <p className="hg-s">或 <a href="/#newsletter">訂閱健康人因電子報</a>，每月收到辦公室就能用的健康知識</p>}
    </div>
  );
}

export function AuthorBox() {
  return (
    <div className="hg-author" style={{ display: 'flex', gap: 16, alignItems: 'center', margin: '28px 0 8px', padding: '18px 20px', border: '1px solid rgba(35,24,21,.12)', borderRadius: 16, background: '#fff' }}>
      <img src="/wp-content/uploads/2026/12/healthergo-about-portrait-150x150.webp" alt="曾嬿蓁 物理治療師" width="64" height="64" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', flex: '0 0 64px', margin: 0 }} />
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 12, letterSpacing: '.12em', color: '#A6520B' }}>作者</p>
        <p style={{ margin: '2px 0 4px', fontSize: 17, fontWeight: 600, color: '#231815' }}>曾嬿蓁（Yen-Chen Tseng）｜物理治療師</p>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: '#6B5D52' }}>
          清華大學工業工程與工程管理學系博士候選人（人因工程組）・中華民國人因工程學會人因工程專業認證。<a href="/#about" style={{ color: '#A6520B' }}>了解更多 →</a>
        </p>
      </div>
    </div>
  );
}

type Topic = { no: string; name: string; url: string; ready: boolean };

/** 文章頁側欄 */
export function Sidebar({ latest, topics }: { latest: { url: string; title: string }[]; topics: Topic[] }) {
  return (
    <div id="secondary" className="widget-area sidebar" role="complementary">
      <aside className="widget widget_block">
        <div className="wp-block-group"><div className="wp-block-group__inner-container is-layout-flow wp-block-group-is-layout-flow">
          <h2 className="wp-block-heading">最新文章</h2>
          <ul className="wp-block-latest-posts__list wp-block-latest-posts is-layout-flow wp-block-latest-posts-is-layout-flow">
            {latest.map((p) => <li key={p.url}><a className="wp-block-latest-posts__post-title" href={p.url}>{p.title}</a></li>)}
          </ul>
        </div></div>
      </aside>
      <aside className="widget widget_block widget_custom_html">
        <div className="hg-cats">
          <h2 className="wp-block-heading">主題目錄</h2>
          <ul id="hg-cat-list">
            {topics.filter((t) => t.ready).map((t) => <li key={t.no}><a href={t.url}><span className="n">{t.no}</span>{t.name}</a></li>)}
            <li className="sep"><a href="/category/notes/">物理治療師隨筆</a></li>
          </ul>
        </div>
      </aside>
      <aside className="widget widget_block widget_custom_html">
        <div className="hg-side">
          <h2 className="wp-block-heading">訂閱健康人因電子報</h2>
          <p>每月 1–2 封，辦公室就能用的健康知識。</p>
          <p><a className="hg-side-btn" href="/#newsletter">免費訂閱</a></p>
          <p className="hg-side-s"><a href="/#contact">合作邀約 →</a></p>
        </div>
      </aside>
    </div>
  );
}
