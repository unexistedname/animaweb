import {
  Graphics,
  RenderTexture,
  type Application,
  type Container,
} from 'pixi.js';
import type { coordinatePositions } from '../../../types/coordinatePositions';
import type React from 'react';
import { Tools } from '../../../enums/tools';

export default function canvasDrawing(
  app: Application,
  container: Container,
  layer: RenderTexture,
  toolRef: React.RefObject<Tools>,
): () => void {
  let lastPos: coordinatePositions;
  let isDrawing: boolean = false;

  const drawingPad: Graphics = new Graphics();
  container.addChild(drawingPad);

  function isDrawingSelected(): boolean {
    return toolRef.current === Tools.BRUSH || toolRef.current === Tools.ERASER;
  }
  function drawing(from: coordinatePositions, to: coordinatePositions): void {
    drawingPad.blendMode =
      toolRef.current === Tools.ERASER ? 'erase' : 'normal';

    drawingPad.moveTo(from.x, from.y);
    drawingPad.lineTo(to.x, to.y);
    drawingPad.stroke({
      width: 5,
      color: 'black',
      cap: 'round',
      join: 'round',
    });

    app.renderer.render({
      target: layer,
      container: drawingPad,
      clear: false,
    });

    drawingPad.clear();
  }
  function toggleDrawing(event: KeyboardEvent) {
    if (event.repeat) return;
    if (event.code === 'KeyB') {
      toolRef.current =
        toolRef.current === Tools.ERASER ? Tools.BRUSH : Tools.ERASER;
    }
  }
  function onStartDrawing(event: MouseEvent): void {
    if (!isDrawingSelected()) return;
    isDrawing = true;

    const localPointerPos: coordinatePositions = container.toLocal({
      x: event.clientX,
      y: event.clientY,
    });

    lastPos = localPointerPos;
  }
  function onDrawing(event: MouseEvent): void {
    if (!isDrawing || !isDrawingSelected()) return;

    const localPointerPos: coordinatePositions = container.toLocal({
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

  container.addEventListener('pointerdown', onStartDrawing);
  container.addEventListener('pointermove', onDrawing);
  container.addEventListener('pointerup', onEndDrawing);
  container.addEventListener('pointerleave', onEndDrawing);
  window.addEventListener('keydown', toggleDrawing);

  return () => {
    container.removeEventListener('pointerdown', onStartDrawing);
    container.removeEventListener('pointermove', onDrawing);
    container.removeEventListener('pointerup', onEndDrawing);
    container.removeEventListener('pointerleave', onEndDrawing);
    window.removeEventListener('keydown', toggleDrawing);
  };
}
