import { Application, Container, RenderTexture, Sprite } from 'pixi.js';
import { useEffect, useRef } from 'react';
import type React from 'react';
import AddCanvasContainer from '../../utils/canvasContainer';
import viewportPan from '../../utils/event-listeners/viewportPan';
import viewportZoomEventListener from '../../utils/event-listeners/viewportZoom';
import type { canvasSize } from '../../types/canvasSize';
import canvasDrawing from '../../utils/event-listeners/canvasDrawing';
import { useTools } from '../../hooks/useTools';
import type ToolsRefContext from '../../types/toolsRefContext';
import addProjectTest from '../../db/addProject';
import type { CanvasRef } from '../../types/canvasRef';

export default function CanvasViewport({
  width,
  height,
}: canvasSize): React.ReactElement {
  const viewportRef: React.RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);
  const tools: ToolsRefContext = useTools();
  const canvasRef: React.RefObject<CanvasRef | null> = useRef<CanvasRef | null>(null);
  
  useEffect(() => {
    // pixi js initialization
    let cleanupPanning: () => void;
    let cleanupZooming: () => void;
    let cleanupDrawing: () => void;
    let app: Application | null = null;
    let isDestroyed: boolean = false;
    
    void (async (): Promise<void> => {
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

      // canvas initialization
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

      // Load db
      const datas = await addProjectTest();

      // ===== UTILITY =====
 


      // For Drawing
      const layerRender: RenderTexture = RenderTexture.create({
        width: width,
        height: height,
      });
      const activeLayerSprite: Sprite = new Sprite(layerRender);
      canvasRef.current = {
        app,
        container: canvasContainer,
        activeLayerSprite,
        layerRender,
        currentLayerId: datas?.layerId,
      };
      canvasContainer.addChild(activeLayerSprite);
      cleanupDrawing = canvasDrawing(canvasRef.current, tools);

      cleanupZooming = viewportZoomEventListener(canvasRef.current);
      cleanupPanning = viewportPan(canvasRef.current, tools);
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  return <div ref={viewportRef} className="absolute"></div>;
}
