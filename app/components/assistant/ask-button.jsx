'use client';
import { LuMessageCircle } from 'react-icons/lu';
import { openAssistant } from './open';

export default function AskButton({ prompt, className = 'btn-primary', children = 'Ask my AI' }) {
  return (
    <button type="button" onClick={() => openAssistant(prompt)} className={className}>
      <LuMessageCircle aria-hidden size={16} />
      {children}
    </button>
  );
}
