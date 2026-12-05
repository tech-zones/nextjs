'use client';
import { IoSparkles } from 'react-icons/io5';
import { openAssistant } from './open';

export default function AskButton({ prompt, className = 'btn-primary', children = 'Ask my AI' }) {
  return (
    <button type="button" onClick={() => openAssistant(prompt)} className={className}>
      <IoSparkles aria-hidden size={16} />
      {children}
    </button>
  );
}
