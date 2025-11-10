import { Logger } from '../utils/Logger';

interface SpatialSource {
  id: string;
  position: [number, number, number];
  gain: number;
}

export class AudioManager {
  private readonly logger = new Logger('AudioManager');
  private context: AudioContext | null = null;
  private readonly sources = new Map<string, SpatialSource>();

  public async initialize(): Promise<void> {
    if (this.context) {
      return;
    }

    try {
      this.context = new AudioContext();
      this.logger.info('Audio context created');
    } catch (error) {
      this.logger.error('Failed to create audio context', error);
    }
  }

  public update(deltaTime: number, entityManager: unknown): void {
    void deltaTime;
    void entityManager;
  }

  public createSpatialSource(id: string, position: [number, number, number]): void {
    this.sources.set(id, { id, position, gain: 1 });
  }

  public removeSource(id: string): void {
    this.sources.delete(id);
  }
}
