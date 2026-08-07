import { useContext } from "react";
import { ToolsContext } from "../context/ToolsRef";
import type ToolsRefContext from "../types/toolsRefContext";

export function useTools(): ToolsRefContext {
  const context: ToolsRefContext | null = useContext(ToolsContext);
  if (!context) throw new Error('https://react.dev/reference/react/useContext');
  return context;
}
