export class Logger {
  public constructor(private readonly context: string) {}

  public info(message: string, ...optionalParams: unknown[]): void {
    console.info(`[${this.context}] ${message}`, ...optionalParams);
  }

  public warn(message: string, ...optionalParams: unknown[]): void {
    console.warn(`[${this.context}] ${message}`, ...optionalParams);
  }

  public error(message: string, ...optionalParams: unknown[]): void {
    console.error(`[${this.context}] ${message}`, ...optionalParams);
  }

  public debug(message: string, ...optionalParams: unknown[]): void {
    if (import.meta.env.DEV) {
      console.debug(`[${this.context}] ${message}`, ...optionalParams);
    }
  }
}
