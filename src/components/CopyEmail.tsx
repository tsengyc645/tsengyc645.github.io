import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('複製 Email：', email);
    }
  };
  return (
    <button type="button" className="hgbtn" style={{ background: '#FFFFFF', color: '#231815' }} onClick={copy}>
      {copied ? '已複製' : '複製 Email'}
    </button>
  );
}
