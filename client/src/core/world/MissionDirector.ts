import missions from '@data/missions/main.json';
import type { EntityManager } from '../ecs/EntityManager';
import type { NetworkClient } from '../net/NetworkClient';
import type { TimeOfDay } from './TimeOfDay';

interface Mission {
  id: string;
  title: string;
  description: string;
  objectives: Array<{ id: string; description: string; type: string }>;
}

interface MissionContext {
  entityManager: EntityManager;
  network: NetworkClient;
  timeOfDay: TimeOfDay;
}

export class MissionDirector {
  private missions: Mission[] = [];
  private missionIndex = 0;
  public currentMission: Mission | null = null;

  public async initialize(): Promise<void> {
    this.missions = (missions as { missions: Mission[] }).missions;
    this.currentMission = this.missions[0] ?? null;
  }

  public update(deltaTime: number, context: MissionContext): void {
    void deltaTime;
    void context;
  }

  public advance(): void {
    if (this.missions.length === 0) {
      return;
    }

    this.missionIndex = (this.missionIndex + 1) % this.missions.length;
    this.currentMission = this.missions[this.missionIndex];
  }
}
