const FIXED_STEP = 1 / 60;

export class GameLoop {
  private accumulator = 0;
  private lastTime = 0;
  private running = false;

  public constructor(
    private readonly onUpdate: (deltaTime: number) => void,
    private readonly onRender: () => void
  ) {}

  public start(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    this.lastTime = performance.now() / 1000;
    requestAnimationFrame(() => this.tick());
  }

  public stop(): void {
    this.running = false;
  }

  private tick(): void {
    if (!this.running) {
      return;
    }

    const now = performance.now() / 1000;
    let delta = now - this.lastTime;
    this.lastTime = now;

    this.accumulator += delta;

    while (this.accumulator >= FIXED_STEP) {
      this.onUpdate(FIXED_STEP);
      this.accumulator -= FIXED_STEP;
    }

    this.onRender();
    requestAnimationFrame(() => this.tick());
  }
}
