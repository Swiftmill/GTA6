export class TimeOfDay {
  public currentTime = 12; // midday

  public update(deltaTime: number): void {
    this.currentTime += deltaTime * 0.05;
    if (this.currentTime >= 24) {
      this.currentTime -= 24;
    }
  }
}
