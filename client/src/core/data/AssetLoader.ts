import { Logger } from '../utils/Logger';

const MOD_PRIORITY_PATHS = ['/mods', '/data'];

export class AssetLoader {
  private readonly logger = new Logger('AssetLoader');

  public async preloadManifests(): Promise<void> {
    await Promise.all([
      this.loadJson('world.json'),
      this.loadJson('vehicles.json'),
      this.loadJson('weapons.json'),
      this.loadJson('traffic.json'),
      this.loadJson('police.json')
    ]);
  }

  public async loadJson<T>(relativePath: string): Promise<T | null> {
    const sanitized = relativePath.replace(/^\//, '');
    for (const prefix of MOD_PRIORITY_PATHS) {
      const candidate = `${prefix}/${sanitized}`;
      const result = await this.fetchJson<T>(candidate);
      if (result) {
        return result;
      }
    }

    return null;
  }

  private async fetchJson<T>(path: string): Promise<T | null> {
    try {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${path}`);
      }
      return (await response.json()) as T;
    } catch (error) {
      this.logger.debug(`Unable to load ${path}`, error);
      return null;
    }
  }
}
