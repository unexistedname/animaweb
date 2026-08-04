import { Application, Container } from 'pixi.js';
import { useEffect, useRef } from 'react';
import AddCanvasContainer from './canvasContainer';
import viewportPan from './utils/event-listeners/viewportPan';
import viewportZoomEventListener from './utils/event-listeners/viewportZoom';
export default function CanvasViewport() {
  const viewportRef = useRef<HTMLDivElement>(null);
  let cleanupPanning: () => void;
  let cleanupZooming: () => void;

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
        width: 1280,
        height: 768,
      });

      canvasContainer.eventMode = 'static';
      app.stage.addChild(canvasContainer);

      // For Zoom
      cleanupZooming = viewportZoomEventListener(app, canvasContainer);

      cleanupPanning = viewportPan(app, canvasContainer);

      // Centering the canvas on init
      canvasContainer.position.set(app.screen.width / 2, app.screen.height / 2);
      canvasContainer.pivot.set(
        canvasContainer.width / 2,
        canvasContainer.height / 2,
      );
    })();

    return () => {
      isDestroyed = true;
      if (cleanupPanning) cleanupPanning();
      if (cleanupZooming) cleanupZooming();
      if (app) {
        app.destroy();
      }
    };
  }, []);

  return <div ref={viewportRef}></div>;
}
