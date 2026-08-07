import {
  createContext,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import type React from 'react';
import { Tools } from '../enums/tools';
import type ToolsRefContext from '../types/toolsRefContext';

export const ToolsContext: React.Context<ToolsRefContext | null> =
  createContext<ToolsRefContext | null>(null);

export function ToolsProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactNode {
  const toolsRef: React.RefObject<Tools> = useRef<Tools>(Tools.BRUSH);
  const [activeTool, setActiveTool]: [Tools, Dispatch<SetStateAction<Tools>>] =
    useState<Tools>(Tools.BRUSH);

  function setTool(tool: Tools): void {
    toolsRef.current = tool;
    setActiveTool(tool);
  }

  return (
    <ToolsContext.Provider
      value={{ toolsRef: toolsRef, activeTool: activeTool, setTool: setTool }}
    >
      {children}
    </ToolsContext.Provider>
  );
}
