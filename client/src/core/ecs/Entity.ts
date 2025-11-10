import type { Component } from './Component';

let entityIdCounter = 0;

export class Entity {
  public readonly id: number;
  private readonly components = new Map<string, Component>();

  public constructor() {
    this.id = entityIdCounter++;
  }

  public addComponent(component: Component): void {
    this.components.set(component.name, component);
  }

  public getComponent<T extends Component>(name: string): T | undefined {
    return this.components.get(name) as T | undefined;
  }

  public removeComponent(name: string): void {
    this.components.delete(name);
  }

  public hasComponent(name: string): boolean {
    return this.components.has(name);
  }

  public listComponents(): Component[] {
    return [...this.components.values()];
  }
}
