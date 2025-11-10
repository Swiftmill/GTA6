import type { Entity } from './Entity';
import type { EntityManager } from './EntityManager';

export interface System {
  readonly id: string;
  update(deltaTime: number, entityManager: EntityManager): void;
  query?(entity: Entity): boolean;
}
