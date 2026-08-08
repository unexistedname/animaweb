import type React from 'react';

export default function VerticalDivider({
  className,
}: {
  className?: string;
}): React.ReactElement {
  return (
    <div
      className={`${className ? className : `bg-white`} w-px h-full`}
    ></div>
  );
}
