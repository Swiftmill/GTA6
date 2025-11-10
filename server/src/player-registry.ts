import { randomUUID } from 'node:crypto';
import type { PlayerState } from './types';

interface PlayerEntry {
  id: string;
  state: PlayerState;
}

export class PlayerRegistry {
  private readonly players = new Map<string, PlayerEntry>();

  public createPlayer(): PlayerEntry {
    const id = randomUUID();
    const state: PlayerState = {
      id,
      position: [0, 0, 0],
      velocity: [0, 0, 0],
      rotation: [0, 0, 0],
      timestamp: Date.now()
    };
    const entry: PlayerEntry = { id, state };
    this.players.set(id, entry);
    return entry;
  }

  public updatePlayerState(id: string, patch: Partial<PlayerState>): void {
    const entry = this.players.get(id);
    if (!entry) {
      return;
    }
    entry.state = { ...entry.state, ...patch, id, timestamp: Date.now() };
  }

  public removePlayer(id: string): void {
    this.players.delete(id);
  }

  public serialize(): PlayerState[] {
    return [...this.players.values()].map((entry) => entry.state);
  }
}
