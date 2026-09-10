// types/canvasEngine.ts
import { Application, Container, RenderTexture, Sprite } from 'pixi.js';

export interface CanvasRef {
  app: Application;
  container: Container;
  activeLayerSprite: Sprite;
  layerRender:RenderTexture;
  currentProjectId?: number;
  currentFrameId?: number;
  currentLayerId?: number;
}

// wip