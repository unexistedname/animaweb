import { Container, Graphics } from 'pixi.js';
import type { CanvasSize } from '../types/canvas';

export default function AddCanvasContainer(size: CanvasSize): Container {
  const container = new Container();
  const graphics = new Graphics()
    .rect(0, 0, size.width, size.height)
    .fill('white');

  container.addChild(graphics);

  return container;
}
