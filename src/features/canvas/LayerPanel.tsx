import type React from 'react';
import LayerContent from '../../components/LayerContent';
import { useState } from 'react';
import IconButton from '../../components/IconButton';

export default function LayerPanel(): React.ReactElement {
  const layers: number[] = [0, 1, 2, 3, 4];
  const [active, setActive] = useState<number>();
  return (
    <div className="top-2/6 right-0 bottom-1/12 absolute flex flex-col bg-gray-950 px-4 py-6 rounded-l-2xl w-48 text-white text-center -translate-y-2/6">
      <p className="pb-4">Layer</p>
      <hr className="pb-4" />
      <ul className="flex flex-col gap-6 min-h-0 overflow-y-auto">
        {layers.map((_, index) => (
          <LayerContent
            isActive={index === active ? true : false}
            onClick={() => setActive(index)}
          />
        ))}
        <IconButton>add</IconButton>
      </ul>
    </div>
  );
}
