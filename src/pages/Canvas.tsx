import TopBar from '../features/canvas/TopBar';
import CanvasViewport from '../features/canvas/CanvasViewport';
import type React from 'react';
import ToolBar from '../features/canvas/Toolbar';
import { ToolsProvider } from '../context/ToolsRef';
import LayerPanel from '../features/canvas/LayerPanel';
import TimelinePanel from '../features/canvas/TimelinePanel';

export default function CanvasPage(): React.ReactElement {
  return (
    <ToolsProvider>
      <div className="relative flex bg-gray-950 w-screen h-screen">
        {/* Make sure the canvas is at the highest (lowest hierarcy) so it doesn't closing the ui */}
        <CanvasViewport width={1280} height={786} />
        <TopBar />
        <ToolBar />
        <LayerPanel />
        <TimelinePanel />
      </div>
    </ToolsProvider>
  );
}
