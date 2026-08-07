import type React from 'react';
import IconButton from '../../components/IconButton';
import { useTools } from '../../hooks/useTools';
import { Tools } from '../../enums/tools';

interface ToolItem {
  icon: string;
  value: Tools;
}

export default function ToolBar(): React.ReactElement {
  const {
    activeTool,
    setTool,
  }: { activeTool: Tools; setTool: (tool: Tools) => void } = useTools();
  const tools: ToolItem[] = [
    {
      icon: 'brush',
      value: Tools.BRUSH,
    },
    {
      icon: 'ink_eraser',
      value: Tools.ERASER,
    },
    {
      icon: 'pan_tool',
      value: Tools.PAN,
    },
  ];
  function changeTool(tool: Tools): void {
    setTool(tool);
  }
  return (
    <div className="top-2/6 left-0 absolute bg-gray-950 px-4 py-6 rounded-r-4xl">
      <ul className="flex flex-col gap-6">
        {tools.map((tool) => (
          <li key={tool.icon}>
            <IconButton
              selected={tool.value === activeTool}
              onClick={() => changeTool(tool.value)}
            >
              {tool.icon}
            </IconButton>
          </li>
        ))}
      </ul>
    </div>
  );
}
