'use client';
import { useState } from 'react';
import { IoCheckmark, IoCopyOutline } from 'react-icons/io5';

export default function CopyButton({ text, label = 'Copy' }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
      className="btn-ghost !px-3 !py-1.5 text-xs"
    >
      {done ? <IoCheckmark aria-hidden /> : <IoCopyOutline aria-hidden />}
      {done ? 'Copied' : label}
    </button>
  );
}
