import { Application, Container } from 'pixi.js';
import type { coordinatePositions } from '../../../types/coordinatePositions';

export default function viewportPan(
  app: Application,
  container: Container,
): () => void {
  let panningMode: boolean = false;
  let isDragging: boolean = false;
  let dragStartPos: coordinatePositions;
  let canvasStartPos: coordinatePositions;

  function onPointerDown(event: MouseEvent): void {
    if (!panningMode) return;

    app.canvas.style.cursor = 'grabbing';
    isDragging = true;
    dragStartPos = {
      x: event.clientX,
      y: event.clientY,
    };
    canvasStartPos = {
      x: container.x,
      y: container.y,
    };
  }
  function onPointerUp(): void {
    if (!panningMode) return;

    app.canvas.style.cursor = 'grab';
    isDragging = false;
  }
  function onPointerMove(event: MouseEvent): void {
    if (!panningMode || !isDragging) return;

    const delta: coordinatePositions = {
      x: event.clientX - dragStartPos.x,
      y: event.clientY - dragStartPos.y,
    };

    container.x = canvasStartPos.x + delta.x;
    container.y = canvasStartPos.y + delta.y;
  }

  function onSpaceDown(event: KeyboardEvent) {
    if (event.repeat) return;
    if (event.code === 'Space') {
      event.preventDefault();
      app.canvas.style.cursor = 'grab';
      panningMode = true;
    }
  }
  function onSpaceUp(event: KeyboardEvent) {
    if (event.code === 'Space') {
      panningMode = false;
      isDragging = false;
      app.canvas.style.cursor = 'default';
    }
  }

  window.addEventListener('keydown', onSpaceDown, { passive: false });
  window.addEventListener('keyup', onSpaceUp);
  app.canvas.addEventListener('pointerdown', onPointerDown);
  app.canvas.addEventListener('pointerup', onPointerUp);
  app.canvas.addEventListener('pointermove', onPointerMove);

  return () => {
    window.removeEventListener('keydown', onSpaceDown);
    window.removeEventListener('keyup', onSpaceUp);
    app.canvas.removeEventListener('pointerdown', onPointerDown);
    app.canvas.removeEventListener('pointerup', onPointerUp);
    app.canvas.removeEventListener('pointermove', onPointerMove);
  };
}
