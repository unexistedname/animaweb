import type React from "react";
import type { Tools } from "../enums/tools";

export default interface ToolsRefContext {
  toolsRef: React.RefObject<Tools>;
  activeTool: Tools;
  setTool: (tool: Tools) => void;
}