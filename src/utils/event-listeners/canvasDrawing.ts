import {
  Graphics,} from 'pixi.js';
import type { coordinatePositions } from '../../types/coordinatePositions';
import { Tools } from '../../enums/tools';
import type ToolsRefContext from '../../types/toolsRefContext';
import type { CanvasRef } from '../../types/canvasRef';

export default function canvasDrawing(
  Canvas: CanvasRef,
  tools: ToolsRefContext,
): () => void {
  let lastPos: coordinatePositions;
  let isDrawing: boolean = false;

  const drawingPad: Graphics = new Graphics();
  Canvas.container.addChild(drawingPad);

  function isDrawingSelected(): boolean {
    return (
      tools.toolsRef.current === Tools.BRUSH ||
      tools.toolsRef.current === Tools.ERASER
    );
  }
  function drawing(from: coordinatePositions, to: coordinatePositions): void {
    drawingPad.blendMode =
      tools.toolsRef.current === Tools.ERASER ? 'erase' : 'normal';

    drawingPad.moveTo(from.x, from.y);
    drawingPad.lineTo(to.x, to.y);
    drawingPad.stroke({
      width: 5,
      color: 'black',
      cap: 'round',
      join: 'round',
    });

    Canvas.app.renderer.render({
      target: Canvas.layerRender,
      container: drawingPad,
      clear: false,
    });

    // save to db
    

    drawingPad.clear();
  }
  function toggleDrawing(event: KeyboardEvent): void {
    if (event.repeat) return;
    if (event.code === 'KeyB') {
      tools.setTool(
        tools.toolsRef.current === Tools.ERASER ? Tools.BRUSH : Tools.ERASER,
      );
    }
  }
  function onStartDrawing(event: MouseEvent): void {
    if (!isDrawingSelected()) return;
    isDrawing = true;

    const localPointerPos: coordinatePositions = Canvas.container.toLocal({
      x: event.clientX,
      y: event.clientY,
    });

    lastPos = localPointerPos;
  }
  function onDrawing(event: MouseEvent): void {
    if (!isDrawing || !isDrawingSelected()) return;
    Canvas.app.canvas.style.cursor = 'default'; // temp
    const localPointerPos: coordinatePositions = Canvas.container.toLocal({
      x: event.clientX,
      y: event.clientY,
    });

    drawing(lastPos, localPointerPos);
    lastPos = localPointerPos;
  }
  function onEndDrawing(): void {
    if (!isDrawingSelected()) return;
    isDrawing = false;
    drawingPad.clear();
  }

  Canvas.container.addEventListener('pointerdown', onStartDrawing);
  Canvas.container.addEventListener('pointermove', onDrawing);
  Canvas.container.addEventListener('pointerup', onEndDrawing);
  Canvas.container.addEventListener('pointerleave', onEndDrawing);
  window.addEventListener('keydown', toggleDrawing);

  return () => {
    Canvas.container.removeEventListener('pointerdown', onStartDrawing);
    Canvas.container.removeEventListener('pointermove', onDrawing);
    Canvas.container.removeEventListener('pointerup', onEndDrawing);
    Canvas.container.removeEventListener('pointerleave', onEndDrawing);
    window.removeEventListener('keydown', toggleDrawing);
  };
}
