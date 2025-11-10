import { EventEmitter } from 'node:events';

type TickHandler = (delta: number) => void;

export class GameLoop {
  private readonly emitter = new EventEmitter();
  private interval: NodeJS.Timeout | null = null;
  private readonly step: number;

  public constructor(private readonly hz: number) {
    this.step = 1 / hz;
    this.start();
  }

  public start(): void {
    if (this.interval) {
      return;
    }

    this.interval = setInterval(() => {
      this.emitter.emit('tick', this.step);
    }, this.step * 1000).unref();
  }

  public stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  public onTick(handler: TickHandler): void {
    this.emitter.on('tick', handler);
  }
}
