import { db } from "./db";

export default async function addProjectTest() {
    const project = await db.projects.get(1);
    
    if (!project) {
        const projectId = await db.projects.add({
            id: 1,
            projectName: "test",
            canvasWidth: 1280,
            canvasHeight: 720,
            fps: 12,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        const frameId = await db.frames.add({
            projectId: projectId,
            index: 0
        });

        const layerId = await db.layers.add({
            frameId: frameId,
            index: 0,
            opacity: 100,
            isVisible: true,
            imageData: new Blob([], { type: 'image/png'})
            
        });

        console.log("Successfully created new project.");
        
        return {
            projectId: projectId,
            frameId: frameId,
            layerId: layerId,
        };
    }
}