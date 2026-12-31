import { useState } from 'react';

export type Region = { key: string; name: string; hint: string; posts: { title: string; url: string }[] };

const SPOTS: Record<string, { label: string; left: number; top: number }> = {
  neck: { label: '肩頸', left: 98, top: 68 },
  wrist: { label: '手腕與手肘', left: 26, top: 210 },
  back: { label: '下背與屁股', left: 98, top: 172 },
  leg: { label: '腿與腳', left: 74, top: 278 },
};
const LINE = { padding: '12px 0', borderTop: '1px solid #E8DDCB', fontSize: 15 };

/** 「哪裡最常痠？」人體圖：點部位會換成該部位的文章 */
export default function BodyMap({ regions }: { regions: Region[] }) {
  const [active, setActive] = useState(regions[0].key);
  const region = regions.find((r) => r.key === active)!;
  return (
    <div className="flex" style={{ gap: 24, alignItems: 'flex-start' }}>
      <div style={{ position: 'relative', width: 240, height: 380, flex: '0 0 auto', margin: '0 auto' }}>
        <svg width="240" height="380" viewBox="0 0 240 380" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
          <g fill="none" stroke="#231815" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="120" cy="48" r="28" fill="#FBF7EE" />
            <path d="M120 76 L120 92" />
            <path d="M78 98 Q120 88 162 98 L154 218 Q120 228 86 218 Z" fill="#FBF7EE" />
            <path d="M78 102 L58 170 L48 232" />
            <path d="M162 102 L182 170 L192 232" />
            <path d="M100 222 L94 366" />
            <path d="M140 222 L146 366" />
          </g>
        </svg>
        {regions.map((r) => (
          <button type="button" key={r.key} className={`hot${r.key === active ? ' on' : ''}`} aria-label={SPOTS[r.key].label} style={{ left: SPOTS[r.key].left, top: SPOTS[r.key].top }} onClick={() => setActive(r.key)}>
            <span className="dot" />
          </button>
        ))}
      </div>
      <div style={{ flex: '1 1 200px', minWidth: 0 }}>
        <div className="flex" style={{ gap: 8, marginBottom: 20 }}>
          {regions.map((r) => (
            <button type="button" key={r.key} className={`chip${r.key === active ? ' on' : ''}`} aria-pressed={r.key === active} onClick={() => setActive(r.key)}>{r.name}</button>
          ))}
        </div>
        <div aria-live="polite">
          <h3 className="serif" style={{ fontSize: 20 }}>{region.name}</h3>
          <p className="body" style={{ fontSize: 14, margin: '6px 0 16px' }}>{region.hint}</p>
          {region.posts.length ? (
            region.posts.map((p) => (
              <a className="hgrow" href={p.url} key={p.url} style={{ display: 'block', ...LINE }}>
                <span className="t">{p.title}</span> →
              </a>
            ))
          ) : (
            <p className="muted" style={LINE}>這個部位的文章準備中</p>
          )}
        </div>
      </div>
    </div>
  );
}
