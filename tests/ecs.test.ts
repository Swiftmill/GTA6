import { describe, it, expect } from 'vitest';
import { EntityManager } from '../client/src/core/ecs/EntityManager';
import type { Component } from '../client/src/core/ecs/Component';

class PositionComponent implements Component {
  public readonly name = 'position';
  public constructor(public x: number, public y: number, public z: number) {}
}

describe('EntityManager', () => {
  it('creates entities and stores components', () => {
    const manager = new EntityManager();
    const entity = manager.createEntity();
    entity.addComponent(new PositionComponent(1, 2, 3));

    const position = entity.getComponent<PositionComponent>('position');
    expect(position).not.toBeUndefined();
    expect(position?.x).toBe(1);
  });

  it('updates notoriety with decay', () => {
    const manager = new EntityManager();
    manager.increaseNotoriety(3);
    expect(manager.getNotorietyLevel()).toBe(3);
    manager.updateSystems(5);
    expect(manager.getNotorietyLevel()).toBeLessThan(3);
  });
});
