import { Application } from 'pixi.js';
import { useEffect, useRef } from 'react';
import AddCanvasContainer from './canvasContainer';
import viewportZoom from './viewport-behaviours/viewportZoom';
export default function CanvasViewport() {
  const viewportRef = useRef<HTMLDivElement>(null);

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

      const canvasContainer = AddCanvasContainer({ width: 1280, height: 768 });
      app.stage.addChild(canvasContainer);
      app.canvas.addEventListener(
        'wheel',
        (event) => viewportZoom(event, canvasContainer),
        {
          passive: false,
        },
      );

      canvasContainer.position.set(app.screen.width / 2, app.screen.height / 2);
      canvasContainer.pivot.set(
        canvasContainer.width / 2,
        canvasContainer.height / 2,
      );
    })();

    return () => {
      isDestroyed = true;
      if (app) {
        app.destroy();
        app.canvas.removeEventListener('wheel', () => viewportZoom);
      }
    };
  }, []);

  return <div ref={viewportRef}></div>;
}
