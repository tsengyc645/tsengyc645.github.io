import { useEffect, useState } from 'react';

/** 右下角回到頂端按鈕 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 100);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      id="to_top_scrollup"
      aria-label="回到頁面頂端"
      className="dashicons dashicons-arrow-up-alt2"
      style={{ display: show ? 'block' : 'none', opacity: hover ? 1 : 0.5, border: 0 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    />
  );
}

/** 文章頁最上方的閱讀進度條 */
export function ReadingProgress() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setValue(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <progress className="readingProgressbar" aria-label="閱讀進度" max={1} value={value} />;
}
