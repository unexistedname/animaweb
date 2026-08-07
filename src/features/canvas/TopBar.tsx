import type React from 'react';
import TextButton from '../../components/TextButton';
import IconButton from '../../components/IconButton';

export default function TopBar(): React.ReactElement {
  const icons: string[] = ['undo', 'redo', 'save', 'more_vert'];
  return (
    <div className="absolute w-full h-14">
      <div className="flex justify-between items-center bg-gray-950 px-4 w-full h-full">
        <TextButton>Back To Main menu</TextButton>

        <ul className="flex gap-6">
          {icons.map((icon) => (
            <li>
              <IconButton>{icon}</IconButton>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
