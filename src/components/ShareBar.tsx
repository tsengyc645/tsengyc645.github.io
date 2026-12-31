import { useEffect, useState, type ReactNode } from 'react';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** 文末分享按鈕：LINE、Facebook、Threads、複製連結 */
export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [native, setNative] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setNative('share' in navigator && window.matchMedia('(pointer:coarse)').matches), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('複製這個連結：', url);
    }
  };
  const u = encodeURIComponent(url);
  return (
    <div className="hg-share">
      <p className="hg-share-t">覺得有幫助？分享給需要的同事朋友</p>
      <button type="button" className="hg-sb hg-sb-native" hidden={!native} onClick={() => navigator.share({ title, url }).catch(() => {})}>
        <Icon><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v13" /></Icon>
        分享（含 IG、LINE）
      </button>
      <div className="hg-share-row">
        <a className="hg-sb" href={`https://social-plugins.line.me/lineit/share?url=${u}`} target="_blank" rel="noopener">
          <Icon><path d="M21 10.5C21 6.4 17 3 12 3S3 6.4 3 10.5c0 3.7 3.2 6.8 7.5 7.4.5.1.7.4.6.9l-.2 1.3c-.1.4.3.7.7.5 2.2-1.2 6-3.6 7.9-5.9.9-1.2 1.5-2.6 1.5-4.2z" /><path d="M8 9v3h1.6" /><path d="M11.5 9v3" /><path d="M13.5 12V9l2.2 3V9" /></Icon>LINE
        </a>
        <a className="hg-sb" href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener">
          <Icon><path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7.5v3.5H10V21h3.5v-7.5H16l.8-3.5h-3.3V7.8c0-.6.4-1 1-1H17z" /></Icon>Facebook
        </a>
        <a className="hg-sb" href={`https://www.threads.net/intent/post?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener">
          <Icon><path d="M16.6 11.2c-.5-2.4-2.1-3.7-4.5-3.7-2.6 0-4.4 1.9-4.4 4.5s1.8 4.5 4.4 4.5c2.2 0 3.5-1.3 3.5-3.2 0-2.7-3.3-3.1-5.2-2.3" /><path d="M19.2 9.2C18.3 5.6 15.7 3.5 12 3.5c-4.6 0-7.5 3.3-7.5 8.5s2.9 8.5 7.5 8.5c3.2 0 5.5-1.6 6.6-4.2" /></Icon>Threads
        </a>
        <button type="button" className="hg-sb hg-sb-copy" onClick={copy}>
          <Icon><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1l-1.4 1.4" /><path d="M14 11a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1l1.4-1.4" /></Icon>
          <span>{copied ? '已複製' : '複製連結'}</span>
        </button>
      </div>
    </div>
  );
}
