import { useState } from 'react';

const MENU = [
  ['#topics', '主題目錄'],
  ['#latest', '衛教文章'],
  ['#services', '線上服務'],
  ['#about', '關於我'],
  ['/category/notes/', '隨筆'],
  ['#contact', '合作邀約'],
  ['/物理治療職業發展/', '治療師職涯'],
] as const;

/** 首頁導覽列：950px 以下改成漢堡選單 */
export default function HomeHeader() {
  const [open, setOpen] = useState(false);
  const links = (close?: () => void) => (
    <>
      {MENU.map(([href, label]) => (
        <a href={href} key={href} onClick={close}>{label}</a>
      ))}
      <a href="/en/" lang="en" hrefLang="en" aria-label="English" onClick={close}>EN</a>
    </>
  );
  return (
    <header style={{ padding: '24px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <a href="/" aria-label="Healthergo 首頁" style={{ display: 'flex', alignItems: 'center', minHeight: 44 }}>
          <img src="/wp-content/uploads/2026/12/healthergo-logo.webp" alt="Healthergo" id="hg-logo" width="467" height="96" style={{ display: 'block', height: 40, width: 'auto' }} />
        </a>
        <nav className="dn" aria-label="主選單">{links()}</nav>
        <button type="button" className="burger" aria-label="開啟選單" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <nav className={`mnav${open ? ' open' : ''}`} aria-label="主選單（手機）">{links(() => setOpen(false))}</nav>
    </header>
  );
}
