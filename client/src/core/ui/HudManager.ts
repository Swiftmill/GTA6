import { Logger } from '../utils/Logger';

interface HudState {
  notoriety: number;
  timeOfDay: number;
  mission: { title: string } | null;
}

export class HudManager {
  private readonly logger = new Logger('Hud');
  private container: HTMLDivElement | null = null;

  public async initialize(): Promise<void> {
    this.container = document.createElement('div');
    this.container.id = 'hud';
    this.container.style.position = 'absolute';
    this.container.style.top = '0';
    this.container.style.left = '0';
    this.container.style.width = '100%';
    this.container.style.pointerEvents = 'none';
    this.container.style.color = '#fff';
    this.container.style.fontFamily = 'sans-serif';
    this.container.style.padding = '16px';
    this.container.style.display = 'flex';
    this.container.style.justifyContent = 'space-between';
    document.body.appendChild(this.container);
    this.logger.info('HUD initialized');
  }

  public update(deltaTime: number, state: HudState): void {
    void deltaTime;
    if (!this.container) {
      return;
    }

    this.container.innerHTML = `
      <div>
        <strong>Mission:</strong> ${state.mission?.title ?? 'None'}
      </div>
      <div>
        <strong>Time:</strong> ${state.timeOfDay.toFixed(2)}
      </div>
      <div>
        <strong>Notoriety:</strong> ${'★'.repeat(Math.floor(state.notoriety))}
      </div>
    `;
  }
}
