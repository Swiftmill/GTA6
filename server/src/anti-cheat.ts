import type { PlayerState } from './types';

interface Packet<T = unknown> {
  type: string;
  payload: T;
}

const MAX_SPEED = 120;

export class AntiCheat {
  public validate(packet: Packet): boolean {
    if (typeof packet?.type !== 'string') {
      return false;
    }

    if (packet.type === 'state:update') {
      return this.validateState(packet.payload as Partial<PlayerState>);
    }

    return true;
  }

  private validateState(state: Partial<PlayerState>): boolean {
    if (!state || typeof state !== 'object') {
      return false;
    }

    if (state.velocity && Array.isArray(state.velocity)) {
      const speed = Math.hypot(...state.velocity);
      if (speed > MAX_SPEED) {
        return false;
      }
    }

    return true;
  }
}
