import { Container } from 'pixi.js';
import type { coordinatePositions } from '../../types/coordinatePositions';
import type { CanvasRef } from '../../types/canvasRef';

export default function viewportZoomEventListener(Canvas: CanvasRef): () => void {
  function eventHandler(event: WheelEvent): void {
    viewportZoom(event, Canvas.container);
  }

  Canvas.app.canvas.addEventListener('wheel', eventHandler, {
    passive: false,
  });

  return () => {
    Canvas.app.canvas.removeEventListener('wheel', eventHandler);
  };
}

function viewportZoom(event: WheelEvent, container: Container): void {
  event.preventDefault();

  const globalPointerPos: coordinatePositions = {
    x: event.clientX,
    y: event.clientY,
  };
  const localPointerPos: coordinatePositions =
    container.toLocal(globalPointerPos);

  const zoomFactor: number =
    event.deltaY / ((event.deltaY / event.deltaY) * 1500);

  container.scale.x *= 1 - zoomFactor;
  container.scale.y *= 1 - zoomFactor;

  // Get the old pointer posisition relatived from the canvas container
  const newGlobalPointerPos: coordinatePositions =
    container.toGlobal(localPointerPos);

  // Transform the canvas' position by global pos' difference
  container.x += globalPointerPos.x - newGlobalPointerPos.x;
  container.y += globalPointerPos.y - newGlobalPointerPos.y;
}

/*

Im so bad at english so here is (not)some explanation about the relative position zoom:
1. So you get the pointer location in the screen with basic HTML event listener (which i call it 'global position')
2. From that global position, we use .toLocal method from pixijs to get the relative position to the canvas (which i call it 'local/canvas position')
for example: 
If your pointer is at the top left of canvas, the global position will give something like hundreds x and y coords,
but when you use .toLocal, you'll get something close to 0,0. since you point at the top left of the canvas container.
3. We'll save those 'local position' for later
4. we zoom
4.5. without relative zoom, it'll just zoom to the center of canvas
5. Remember those 'local position' we got earlier? now it's at different place at screen
analogy: if you pointer is at top left of canvas, and you zoom in without moving your pointer, you'll notice the 'top left canvas' is moving to the left, since we zoom in
6. now we convert back those local position back to global with .toGlobal. so now you'll get the global position of your old pointer
7. Since the point is moving, we get the difference
for example:
using the 'zoom in at top left' example earlier, the difference is probably at minus x
8. Using those diff, we move the canvas back to the old position, relatively to the pointer 


example:
- old global position : 1,1
- local position : 0,0
[zoooom in]
- new global position (without convert) : still 1,1 (since you didn't move the pointer)
- zoom factor : -1, 1 (the point move to the top left)
- new global position (with convert) : oldGlobal(1,1) + zoom(-1, 1) = (0,2)
- new local position (if converted from new global) = (1, -1)
- our expected local position : 0,0, same as the old one
- now we calculate the difference:
new(0,2)- old(1,1) = (-1, 1)
- now we transfomr the canvas with the newly acquired difference
local(1, -1) + diff(-1, 1) = (0,0)

*/
