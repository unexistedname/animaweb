import { Dexie, type EntityTable } from 'dexie';
import type { Projects, Frame, Layer } from '../types/db';

export const db = new Dexie('AnimaDatabase') as Dexie & {
  projects: EntityTable<Projects, 'id'>;
  frames: EntityTable<Frame, 'id'>;
  layers: EntityTable<Layer, 'id'>;
};

db.version(1).stores({
  projects: '++id, projectName',
  frames: '++id, projectId, index',
  layers: '++id, frameId, index',
});
