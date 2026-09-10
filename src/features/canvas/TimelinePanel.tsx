import { useState } from 'react';
import IconButton from '../../components/IconButton';
import type React from 'react';
import FrameContent from '../../components/FrameContent';
import VerticalDivider from '../../components/VerticalDivider';


export default function TimelinePanel(): React.ReactElement {
  const frames: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const [active, setActive] = useState<number>(0);
  const [canNext, toggleCanNext] = useState<boolean>(true);
  const [canPrev, toggleCanPrev] = useState<boolean>(false);
  function onReset(): void {
    setActive(0);
  }
  function onNextFrame(): void {
    if (active != frames.length - 1) {
      setActive(active + 1);
      toggleCanPrev(true);
    } else {
      toggleCanNext(false);
    }
  }
  function onPrevFrame(): void {
    if (active != 0) {
      setActive(active - 1);
      toggleCanNext(true);
    } else {
      toggleCanPrev(false);
    }
  }

  return (
    <div className="bottom-0 absolute w-full h-48">
      <div className="flex items-center gap-7 bg-gray-950 p-4 w-full h-full">
        <div className="flex flex-col justify-around h-full">
          <IconButton>add</IconButton>
          <IconButton>content_copy</IconButton>
          <IconButton>delete</IconButton>
        </div>
        <VerticalDivider />
        <FramesPanel frames={frames} active={active} setActive={setActive} />
        <VerticalDivider />
        <div className="gap-x-7 gap-y-2 grid grid-cols-2 grid-rows-4 text-white">
          <div className="col-span-2 text-right">
            <span>{active + 1}</span>
            <span>/</span>
            <span>{frames.length}</span>
          </div>
          <div className="col-span-2 text-right">12 fps</div>
          <IconButton>play_pause</IconButton>
          <IconButton onClick={onReset}>stop_circle</IconButton>
          <IconButton onClick={onPrevFrame} disabled={!canPrev}>
            skip_previous
          </IconButton>
          <IconButton onClick={onNextFrame} disabled={!canNext}>
            skip_next
          </IconButton>
        </div>
      </div>
    </div>
  );
}

function FramesPanel({
  frames,
  active,
  setActive,
}: {
  frames: number[];
  active: number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
}): React.ReactElement {
  return (
    <ul className="flex flex-row flex-1 gap-7 overflow-x-auto text-white">
      {frames.map((_, index) => (
        <li className="h-full">
          <FrameContent
            isActive={index === active ? true : false}
            onClick={() => setActive(index)}
          />
        </li>
      ))}
    </ul>
  );
}
