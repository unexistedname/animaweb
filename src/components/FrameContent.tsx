import type React from 'react';

export default function FrameContent({
  isActive = false,
  onClick,
}: {
  isActive?: boolean;
  onClick?: () => void;
}): React.ReactElement {
  return (
    <div
      className={`flex flex-col gap-4 border ${isActive ? `border-blue-500 border-2` : `border-black hover:border-white`}`}
      onClick={onClick}
    >
      <div className="flex-1 bg-white max-w-48 h-full">
        <img
          src="/cuayo.png"
          alt="cuayo"
          className="w-full h-full object-contain"
        />
      </div>

      <p className="text-center">12</p>
    </div>
  );
}
