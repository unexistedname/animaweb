import { Application, Container, RenderTexture, Sprite } from 'pixi.js';
import { useEffect, useRef } from 'react';
import AddCanvasContainer from './canvasContainer';
import viewportPan from './utils/event-listeners/viewportPan';
import viewportZoomEventListener from './utils/event-listeners/viewportZoom';
import type { canvasSize } from '../types/canvasSize';
import canvasDrawing from './utils/event-listeners/canvasDrawing';
import type { Tools } from '../enums/tools';

export default function CanvasViewport({ width, height }: canvasSize) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const activeToolRef = useRef<Tools>('BRUSH');

  let cleanupPanning: () => void;
  let cleanupZooming: () => void;
  let cleanupDrawing: () => void;

  useEffect(() => {
    let app: Application | null = null;
    let isDestroyed: boolean = false;

    (async () => {
      const app_temp: Application = new Application();
      await app_temp.init({
        background: '#6c6e6f',
        resizeTo: window,
      });

      if (isDestroyed) {
        app_temp.destroy();
        return;
      }

      app = app_temp;
      viewportRef.current?.appendChild(app.canvas);

      // Changed later
      const canvasContainer: Container = AddCanvasContainer({
        width: width,
        height: height,
      });

      canvasContainer.eventMode = 'static';
      app.stage.addChild(canvasContainer);

      // Centering the canvas on init
      canvasContainer.position.set(app.screen.width / 2, app.screen.height / 2);
      canvasContainer.pivot.set(
        canvasContainer.width / 2,
        canvasContainer.height / 2,
      );

      // ===== UTILITY =====

      cleanupZooming = viewportZoomEventListener(app, canvasContainer);
      cleanupPanning = viewportPan(app, canvasContainer, activeToolRef);

      // For Drawing
      const canvasLayer = RenderTexture.create({
        width: width,
        height: height,
      });
      const activeCanvasLayer = new Sprite(canvasLayer);
      canvasContainer.addChild(activeCanvasLayer);
      cleanupDrawing = canvasDrawing(app, canvasContainer, canvasLayer, activeToolRef);
    })();

    return () => {
      isDestroyed = true;
      if (cleanupPanning) cleanupPanning();
      if (cleanupZooming) cleanupZooming();
      if (cleanupDrawing) cleanupDrawing();
      if (app) {
        app.destroy();
      }
    };
  }, []);

  return <div ref={viewportRef}></div>;
}
