import type React from 'react';

interface IconButton {
  children: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}
// Search the icon you want here https://fonts.google.com/icons and just put the icon name as children
export default function IconButton({
  children,
  selected = false,
  disabled = false,
  onClick = () => {},
}: IconButton): React.ReactElement {
  return (
    <button type="button" onClick={disabled ? undefined : onClick}>
      <i
        className={`${disabled ? `text-gray-400 cursor-not-allowed` : selected ? `text-blue-500 cursor-default` : `hover:text-gray-400 text-white cursor-pointer`} material-symbols-outlined`}
      >
        {children}
      </i>
    </button>
  );
}
