import {
  Graphics,
  RenderTexture,
  type Application,
  type Container,
} from 'pixi.js';
import type { canvasSize } from '../../../types/canvasSize';
import type { coordinatePositions } from '../../../types/coordinatePositions';
export default function canvasDrawing(
  app: Application,
  container: Container,
  layer: RenderTexture,
  size: canvasSize,
) {
  const drawingPad: Graphics = new Graphics();
  container.addChild(drawingPad);
  let isDrawing: boolean = false;
  let lastPos: coordinatePositions;
  let eraserMode: boolean = false;

  function drawing(from: coordinatePositions, to: coordinatePositions): void {
    drawingPad.stroke({
      width: 5,
      color: 'black',
      cap: 'round',
      join: 'round',
    });
    drawingPad.blendMode = eraserMode ? 'erase' : 'normal';
    drawingPad.moveTo(from.x, from.y);
    drawingPad.lineTo(to.x, to.y);
  }
  function toggleEraser(event: KeyboardEvent) {
    if (event.repeat) return;
    if (event.code === 'KeyB') {
      eraserMode = !eraserMode;
      console.log(eraserMode);
    }
  }

  function onStartDrawing(event: MouseEvent): void {
    isDrawing = true;
    const localPointerPos: coordinatePositions = container.toLocal({
      x: event.clientX,
      y: event.clientY,
    });
    lastPos = localPointerPos;
  }
  function onDrawing(event: MouseEvent): void {
    if (!isDrawing) return;

    const localPointerPos: coordinatePositions = container.toLocal({
      x: event.clientX,
      y: event.clientY,
    });

    drawing(lastPos, localPointerPos);
    lastPos = localPointerPos;
  }
  function onEndDrawing(): void {
    isDrawing = false;
    app.renderer.render({
      target: layer,
      container: drawingPad,
      clear: false,
    });
    drawingPad.clear();
  }

  container.addEventListener('pointerdown', onStartDrawing);
  container.addEventListener('pointermove', onDrawing);
  container.addEventListener('pointerup', onEndDrawing);
  container.addEventListener('pointerleave', onEndDrawing);
  window.addEventListener('keydown', toggleEraser);
}
