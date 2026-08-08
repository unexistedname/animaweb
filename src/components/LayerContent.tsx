import type React from 'react';

import IconButton from './IconButton';
import { useState } from 'react';
export default function LayerContent({
  isActive = false,
  onClick,
}: {
  isActive?: boolean;
  onClick?: () => void;
}): React.ReactElement {
  const [isVisible, toggleVisible] = useState<boolean>(true);
  return (
    <div
      className={`flex flex-col gap-4 border ${isActive ? `border-blue-500 border-2` : `border-black hover:border-white`}`}
      onClick={onClick}
    >
      <div className="bg-white w-full h-24">
        <img
          src="/cuayo.png"
          alt="cuayo"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-row justify-around">
        <IconButton onClick={() => toggleVisible(!isVisible)}>
          {isVisible ? 'visibility' : 'visibility_off'}
        </IconButton>
        <IconButton>delete</IconButton>
      </div>
    </div>
  );
}
