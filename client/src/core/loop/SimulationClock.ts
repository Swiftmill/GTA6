export class SimulationClock {
  private _time = 0;

  public get time(): number {
    return this._time;
  }

  public step(deltaTime: number): void {
    this._time += deltaTime;
  }
}
