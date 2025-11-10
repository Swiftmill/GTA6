import { Entity } from './Entity';
import type { System } from './System';

interface NotorietyState {
  value: number;
  decayTimer: number;
}

export class EntityManager {
  private readonly entities = new Map<number, Entity>();
  private readonly systems = new Map<string, System>();
  private notoriety: NotorietyState = { value: 0, decayTimer: 0 };

  public createEntity(): Entity {
    const entity = new Entity();
    this.entities.set(entity.id, entity);
    return entity;
  }

  public destroyEntity(id: number): void {
    this.entities.delete(id);
  }

  public getEntity(id: number): Entity | undefined {
    return this.entities.get(id);
  }

  public registerSystem(system: System): void {
    if (this.systems.has(system.id)) {
      throw new Error(`System with id "${system.id}" already registered`);
    }

    this.systems.set(system.id, system);
  }

  public updateSystems(deltaTime: number): void {
    for (const system of this.systems.values()) {
      system.update(deltaTime, this);
    }

    this.updateNotoriety(deltaTime);
  }

  public queryEntities(predicate: (entity: Entity) => boolean): Entity[] {
    return [...this.entities.values()].filter(predicate);
  }

  public increaseNotoriety(value: number): void {
    this.notoriety.value = Math.min(5, this.notoriety.value + value);
    this.notoriety.decayTimer = 10;
  }

  public decreaseNotoriety(value: number): void {
    this.notoriety.value = Math.max(0, this.notoriety.value - value);
  }

  public getNotorietyLevel(): number {
    return this.notoriety.value;
  }

  private updateNotoriety(deltaTime: number): void {
    if (this.notoriety.value <= 0) {
      return;
    }

    this.notoriety.decayTimer -= deltaTime;
    if (this.notoriety.decayTimer <= 0) {
      this.decreaseNotoriety(deltaTime * 0.1);
    }
  }
}
