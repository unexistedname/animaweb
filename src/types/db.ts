export interface Projects {
  id: number;
  projectName: string;
  canvasWidth: number;
  canvasHeight: number;
  fps: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Frame {
  id: number;
  projectId: number;
  index: number;
}

export interface Layer {
  id: number;
  frameId: number;
  index: number;
  opacity: number;
  isVisible: boolean;
  imageData: Blob;
}
