import type React from 'react';

interface IconButton {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export default function IconButton({
  children,
  selected = false,
  onClick = () => {}
}: IconButton): React.ReactElement {
  return (
    <button type="button" onClick={onClick}>
      <i
        className={`${selected ? `text-blue-500 cursor-default` : `hover:text-gray-400 text-white cursor-pointer`} material-symbols-outlined`}
      >
        {children}
      </i>
    </button>
  );
}
