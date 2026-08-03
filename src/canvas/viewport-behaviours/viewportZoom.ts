import { Container } from "pixi.js";

export default function viewportZoom(event: WheelEvent, container: Container) {
  event.preventDefault();

  const zoomFactor = event.deltaY / ((event.deltaY / event.deltaY) * 1500);

  container.scale.x *= 1 - zoomFactor;
  container.scale.y *= 1 - zoomFactor;
}
