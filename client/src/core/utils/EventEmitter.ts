type EventHandler<T> = (payload: T) => void;

type EventMap = Record<string, unknown>;

export class EventEmitter<TEvents extends EventMap> {
  private readonly listeners = new Map<keyof TEvents, Set<EventHandler<TEvents[keyof TEvents]>>>();

  public on<TKey extends keyof TEvents>(event: TKey, handler: EventHandler<TEvents[TKey]>): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler as EventHandler<TEvents[keyof TEvents]>);
  }

  public off<TKey extends keyof TEvents>(event: TKey, handler: EventHandler<TEvents[TKey]>): void {
    this.listeners.get(event)?.delete(handler as EventHandler<TEvents[keyof TEvents]>);
  }

  public emit<TKey extends keyof TEvents>(event: TKey, payload: TEvents[TKey]): void {
    this.listeners.get(event)?.forEach((handler) => handler(payload));
  }
}
