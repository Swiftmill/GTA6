import { BoxGeometry, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import type { EntityManager } from '../ecs/EntityManager';
import { Renderer } from '../rendering/Renderer';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { Logger } from '../utils/Logger';
import { AssetLoader } from '../data/AssetLoader';
import type { Component } from '../ecs/Component';

interface TileComponent extends Component {
  center: Vector3;
  size: number;
}

interface Tile {
  id: string;
  position: Vector3;
  loaded: boolean;
}

export class WorldStreamer {
  private readonly logger = new Logger('WorldStreamer');
  private readonly assetLoader = new AssetLoader();
  private readonly tiles: Tile[] = [];
  private readonly loadRadius = 3;
  private readonly tileSize = 256;

  public constructor(
    private readonly entityManager: EntityManager,
    private readonly renderer: Renderer,
    private readonly physics: PhysicsWorld
  ) {}

  public async initialize(): Promise<void> {
    await this.assetLoader.preloadManifests();
    for (let x = -this.loadRadius; x <= this.loadRadius; x += 1) {
      for (let z = -this.loadRadius; z <= this.loadRadius; z += 1) {
        const tile: Tile = {
          id: `${x}:${z}`,
          position: new Vector3(x * this.tileSize, 0, z * this.tileSize),
          loaded: false
        };
        this.tiles.push(tile);
      }
    }
    this.logger.info(`Prepared ${this.tiles.length} tiles`);
  }

  public async loadInitialCityTiles(): Promise<void> {
    await Promise.all(this.tiles.map((tile) => this.loadTile(tile)));
  }

  public update(deltaTime: number, worldTime: number): void {
    void deltaTime;
    void worldTime;
    // TODO: integrate player position and streaming logic.
  }

  private async loadTile(tile: Tile): Promise<void> {
    if (tile.loaded) {
      return;
    }

    const block = new Mesh(
      new BoxGeometry(this.tileSize, 5, this.tileSize),
      new MeshStandardMaterial({ color: 0x223344 })
    );
    block.position.copy(tile.position);
    this.renderer.debugAdd(block);

    const entity = this.entityManager.createEntity();
    const component: TileComponent = {
      name: 'tile',
      center: tile.position.clone(),
      size: this.tileSize
    };
    entity.addComponent(component);

    this.physics.addRigidBody(entity.id, {
      shape: 'box',
      size: [this.tileSize, 5, this.tileSize],
      position: [tile.position.x, tile.position.y, tile.position.z]
    });

    tile.loaded = true;
    this.logger.debug(`Loaded tile ${tile.id}`);
  }
}
