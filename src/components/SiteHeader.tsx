import { useEffect, useRef, useState } from 'react';

const MENU = [
  ['/#topics', '主題目錄'],
  ['/blog/', '衛教文章'],
  ['/#services', '線上服務'],
  ['/#about', '關於我'],
  ['/category/notes/', '隨筆'],
  ['/#contact', '合作邀約'],
  ['/物理治療職業發展/', '治療師職涯'],
] as const;

/** 內頁上方的導覽列：往下捲會固定在頂端，1140px 以下改成漢堡選單。 */
export default function SiteHeader({ logo, siteName }: { logo: string; siteName: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const [fixed, setFixed] = useState(false);
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const onScroll = () => setFixed(window.scrollY > 0);
    const onResize = () => {
      setHeight(header.current?.offsetHeight);
      if (window.innerWidth > 1140) setOpen(false);
    };
    onScroll();
    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('onepress-menu-mobile-opening', open);
  }, [open]);

  const menuStyle = open ? { top: height, height: `calc(100vh - ${height ?? 75}px)`, overflow: 'auto' } : undefined;

  return (
    <div className="followWrap" ref={wrap} style={height ? { height } : undefined}>
      <header
        id="masthead"
        ref={header}
        className={`site-header header-contained is-sticky no-t h-on-top ${fixed ? 'header-fixed' : 'no-scroll'}`}
        style={fixed ? { top: 0 } : undefined}
      >
        <div className="container">
          <div className="site-branding">
            <div className="site-brand-inner has-logo-img no-desc">
              <div className="site-logo-div">
                <a href="/" className="custom-logo-link no-t-logo" rel="home">
                  <img width="160" height="32" src={logo} className="custom-logo" alt={siteName} />
                </a>
              </div>
            </div>
          </div>
          <div className="header-right-wrapper">
            <a
              href="#0"
              id="nav-toggle"
              role="button"
              aria-expanded={open}
              className={open ? 'nav-is-visible' : undefined}
              onClick={(e) => {
                e.preventDefault();
                setOpen(!open);
              }}
            >
              選單<span></span>
            </a>
            <nav id="site-navigation" className="main-navigation" aria-label="主選單">
              <ul className={`onepress-menu${open ? ' onepress-menu-mobile' : ''}`} style={menuStyle}>
                {MENU.map(([href, label]) => (
                  <li className="menu-item" key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </div>
  );
}
