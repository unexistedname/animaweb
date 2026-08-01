import { Application } from 'pixi.js';
import { useEffect, useRef } from 'react';

interface CanvasSize {
  width: number,
  height: number,
}

export default function CanvasView({width, height} : CanvasSize) {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let app: Application | null = null;
    let isDestroyed: boolean = false;

    (async () => {
      const app_temp: Application = new Application();
      await app_temp.init({
        background: '#1099bb',
        width: width,
        height: height,
      });

      if (isDestroyed) {
        app_temp.destroy();
        return;
      }

      app = app_temp;
      canvasRef.current?.appendChild(app.canvas);
    })();

    return () => {
      isDestroyed = true;
      app ? app.destroy() : {};
    };
  }, []);

  return <div ref={canvasRef}></div>;
}
