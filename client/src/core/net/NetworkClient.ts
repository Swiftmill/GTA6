import { Logger } from '../utils/Logger';
import type { EntityManager } from '../ecs/EntityManager';

interface PendingMessage {
  type: string;
  payload: unknown;
}

export class NetworkClient {
  private readonly logger = new Logger('NetworkClient');
  private socket: WebSocket | null = null;
  private readonly queue: PendingMessage[] = [];

  public async connect(): Promise<void> {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      return;
    }

    this.socket = new WebSocket('ws://localhost:8080');
    this.socket.addEventListener('open', () => this.flushQueue());
    this.socket.addEventListener('message', (event) => this.handleMessage(event));
    this.socket.addEventListener('close', () => this.logger.warn('Connection closed'));
    this.socket.addEventListener('error', (event) => this.logger.error('Socket error', event));
  }

  public update(deltaTime: number, entityManager: EntityManager): void {
    void deltaTime;
    void entityManager;
  }

  public send(type: string, payload: unknown): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type, payload }));
    } else {
      this.queue.push({ type, payload });
    }
  }

  private handleMessage(event: MessageEvent<string>): void {
    try {
      const data = JSON.parse(event.data) as { type: string; payload: unknown };
      this.logger.debug(`Received message: ${data.type}`);
    } catch (error) {
      this.logger.error('Failed to parse incoming message', error);
    }
  }

  private flushQueue(): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      return;
    }

    for (const message of this.queue.splice(0)) {
      this.socket.send(JSON.stringify(message));
    }
  }
}
