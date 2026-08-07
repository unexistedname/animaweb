import type React from 'react';
import './TextButton.css';

export default function TextButton({ children }: {children: React.ReactNode}): React.ReactElement {
  return (
    <button
      type="button"
      className="relative px-5 py-1.5 w-fit h-fit font-bold text-white cursor-pointer buttonStyle"
    >
      {children}
    </button>
  );
}
