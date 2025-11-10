import { Logger } from '../utils/Logger';

export interface InputState {
  moveForward: number;
  moveRight: number;
  sprint: boolean;
  jump: boolean;
  action: boolean;
  cameraDelta: { x: number; y: number };
}

export class InputManager {
  private readonly logger = new Logger('InputManager');
  private readonly keys = new Set<string>();
  private lastMousePosition: { x: number; y: number } | null = null;
  private cameraDelta = { x: 0, y: 0 };

  public constructor(private readonly canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', (event) => this.keys.add(event.key.toLowerCase()));
    window.addEventListener('keyup', (event) => this.keys.delete(event.key.toLowerCase()));

    canvas.addEventListener('pointerdown', () => canvas.requestPointerLock());
    window.addEventListener('mousemove', (event) => this.handleMouseMove(event));
    window.addEventListener('blur', () => this.reset());
  }

  public update(): void {
    // Nothing yet; this method exists for future mobile/gamepad integration.
  }

  public getState(): InputState {
    const state: InputState = {
      moveForward: (this.keys.has('w') ? 1 : 0) - (this.keys.has('s') ? 1 : 0),
      moveRight: (this.keys.has('d') ? 1 : 0) - (this.keys.has('a') ? 1 : 0),
      sprint: this.keys.has('shift'),
      jump: this.keys.has(' '),
      action: this.keys.has('e'),
      cameraDelta: { ...this.cameraDelta }
    };
    this.cameraDelta = { x: 0, y: 0 };
    return state;
  }

  private handleMouseMove(event: MouseEvent): void {
    if (document.pointerLockElement !== this.canvas) {
      this.lastMousePosition = null;
      return;
    }

    if (this.lastMousePosition) {
      this.cameraDelta = {
        x: this.cameraDelta.x + event.movementX,
        y: this.cameraDelta.y + event.movementY
      };
    }

    this.lastMousePosition = { x: event.clientX, y: event.clientY };
  }

  private reset(): void {
    this.keys.clear();
    this.cameraDelta = { x: 0, y: 0 };
    this.lastMousePosition = null;
    this.logger.info('Input reset');
  }
}
