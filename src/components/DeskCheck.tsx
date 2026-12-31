import { useState } from 'react';

const ITEMS = ['螢幕上緣大約在眼睛高度，或略低一點', '打字時肩膀放鬆，手肘大約呈 90 度', '每 30–45 分鐘會起身或換個姿勢'];

/** 30 秒工作站小檢查 */
export default function DeskCheck() {
  const [done, setDone] = useState(ITEMS.map(() => false));
  const count = done.filter(Boolean).length;
  const tip =
    count === 3 ? '基本設定都做到了，接著可以看看久坐時的動作習慣。'
    : count > 0 ? '已經有好的開始，剩下的項目可以在主題目錄找到做法。'
    : '先從一個小調整開始，主題目錄會帶你找到方向。';
  return (
    <>
      {ITEMS.map((text, i) => (
        <div key={text} className="flex" style={{ alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '16px 0', borderBottom: '1px solid #E8DDCB', flexWrap: 'nowrap' }}>
          <span>{text}</span>
          <button type="button" className={`tog${done[i] ? ' on' : ''}`} aria-pressed={done[i]} onClick={() => setDone(done.map((d, j) => (j === i ? !d : d)))}>
            {done[i] ? '有做到' : '還沒'}
          </button>
        </div>
      ))}
      <p aria-live="polite" style={{ marginTop: 24, padding: '20px 24px', borderRadius: 16, background: '#fff' }}>{`已做到 ${count} / 3。${tip}`}</p>
    </>
  );
}
