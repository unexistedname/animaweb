import type { coordinatePositions } from '../../types/coordinatePositions';
import { Tools } from '../../enums/tools';
import type ToolsRefContext from '../../types/toolsRefContext';
import type { CanvasRef } from '../../types/canvasRef';

export default function viewportPan(
  Canvas: CanvasRef,
  tools: ToolsRefContext,
): () => void {
  let isDragging: boolean = false;
  let dragStartPos: coordinatePositions;
  let canvasStartPos: coordinatePositions;
  let prevTool: Tools = tools.toolsRef.current;

  function isPanning(): boolean {
    return tools.toolsRef.current == Tools.PAN;
  }
  function onPointerDown(event: MouseEvent): void {
    if (!isPanning()) return;

    Canvas.app.canvas.style.cursor = 'grabbing';
    isDragging = true;

    dragStartPos = {
      x: event.clientX,
      y: event.clientY,
    };
    canvasStartPos = {
      x: Canvas.container.x,
      y: Canvas.container.y,
    };
  }
  function onPointerUp(): void {
    if (!isPanning()) return;

    Canvas.app.canvas.style.cursor = 'grab';
    isDragging = false;
  }
  function onPointerMove(event: MouseEvent): void {
    if (!isPanning() || !isDragging) return;

    const delta: coordinatePositions = {
      x: event.clientX - dragStartPos.x,
      y: event.clientY - dragStartPos.y,
    };

    Canvas.container.x = canvasStartPos.x + delta.x;
    Canvas.container.y = canvasStartPos.y + delta.y;
  }

  function onSpaceDown(event: KeyboardEvent) {
    event.preventDefault();
    if (event.repeat) return;
    if (event.code === 'Space') {
      Canvas.app.canvas.style.cursor = 'grab';
      prevTool = tools.toolsRef.current;
      tools.setTool(Tools.PAN);
    }
  }
  function onSpaceUp(event: KeyboardEvent) {
    if (event.code === 'Space') {
      tools.setTool(prevTool);
      isDragging = false;
      Canvas.app.canvas.style.cursor = 'default';
    }
  }

  window.addEventListener('keydown', onSpaceDown, { passive: false });
  window.addEventListener('keyup', onSpaceUp);
  Canvas.app.canvas.addEventListener('pointerdown', onPointerDown);
  Canvas.app.canvas.addEventListener('pointerup', onPointerUp);
  Canvas.app.canvas.addEventListener('pointermove', onPointerMove);

  return () => {
    window.removeEventListener('keydown', onSpaceDown);
    window.removeEventListener('keyup', onSpaceUp);
    Canvas.app.canvas.removeEventListener('pointerdown', onPointerDown);
    Canvas.app.canvas.removeEventListener('pointerup', onPointerUp);
    Canvas.app.canvas.removeEventListener('pointermove', onPointerMove);
  };
}
