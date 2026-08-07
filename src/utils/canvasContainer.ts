import { Container, Graphics } from 'pixi.js';
import type { canvasSize } from '../types/canvasSize';

export default function AddCanvasContainer(size: canvasSize): Container {
  const container: Container = new Container();
  const graphics: Graphics = new Graphics()
    .rect(0, 0, size.width, size.height)
    .fill('white');

  container.addChild(graphics);

  return container;
}
