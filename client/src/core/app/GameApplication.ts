import { GameLoop } from '../loop/GameLoop';
import { Renderer } from '../rendering/Renderer';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { AudioManager } from '../audio/AudioManager';
import { InputManager } from '../input/InputManager';
import { NetworkClient } from '../net/NetworkClient';
import { WorldStreamer } from '../world/WorldStreamer';
import { HudManager } from '../ui/HudManager';
import type { GameContext } from './GameContext';
import { EntityManager } from '../ecs/EntityManager';
import { SimulationClock } from '../loop/SimulationClock';
import { WeatherSystem } from '../world/WeatherSystem';
import { TimeOfDay } from '../world/TimeOfDay';
import { MissionDirector } from '../world/MissionDirector';
import { Logger } from '../utils/Logger';

export class GameApplication {
  private readonly loop: GameLoop;
  private readonly renderer: Renderer;
  private readonly physics: PhysicsWorld;
  private readonly audio: AudioManager;
  private readonly input: InputManager;
  private readonly network: NetworkClient;
  private readonly worldStreamer: WorldStreamer;
  private readonly hud: HudManager;
  private readonly entityManager: EntityManager;
  private readonly weather: WeatherSystem;
  private readonly timeOfDay: TimeOfDay;
  private readonly missionDirector: MissionDirector;
  private readonly clock: SimulationClock;
  private readonly logger = new Logger('GameApplication');
  private readonly context: GameContext;

  public constructor(private readonly canvas: HTMLCanvasElement) {
    this.entityManager = new EntityManager();
    this.clock = new SimulationClock();
    this.renderer = new Renderer(canvas);
    this.physics = new PhysicsWorld();
    this.audio = new AudioManager();
    this.input = new InputManager(canvas);
    this.network = new NetworkClient();
    this.worldStreamer = new WorldStreamer(this.entityManager, this.renderer, this.physics);
    this.hud = new HudManager();
    this.weather = new WeatherSystem();
    this.timeOfDay = new TimeOfDay();
    this.missionDirector = new MissionDirector();
    this.loop = new GameLoop((dt) => this.update(dt), () => this.render());
    this.context = {
      loop: this.loop,
      renderer: this.renderer,
      physics: this.physics,
      audio: this.audio,
      input: this.input,
      network: this.network,
      worldStreamer: this.worldStreamer,
      hud: this.hud,
      entityManager: this.entityManager,
      weather: this.weather,
      timeOfDay: this.timeOfDay,
      missionDirector: this.missionDirector,
      clock: this.clock
    };
  }

  public getContext(): GameContext {
    return this.context;
  }

  public async start(): Promise<void> {
    await Promise.all([
      this.renderer.initialize(),
      this.physics.initialize(),
      this.audio.initialize(),
      this.worldStreamer.initialize(),
      this.hud.initialize(),
      this.missionDirector.initialize()
    ]);

    await this.network.connect();
    this.loop.start();
    this.logger.info('Game loop started.');

    await this.worldStreamer.loadInitialCityTiles();
  }

  private update(deltaTime: number): void {
    this.clock.step(deltaTime);
    this.input.update();
    this.weather.update(deltaTime, this.timeOfDay);
    this.timeOfDay.update(deltaTime);
    this.missionDirector.update(deltaTime, {
      entityManager: this.entityManager,
      network: this.network,
      timeOfDay: this.timeOfDay
    });
    this.physics.update(deltaTime, this.entityManager);
    this.worldStreamer.update(deltaTime, this.clock.time);
    this.network.update(deltaTime, this.entityManager);
    this.entityManager.updateSystems(deltaTime);
    this.audio.update(deltaTime, this.entityManager);
    this.hud.update(deltaTime, {
      notoriety: this.entityManager.getNotorietyLevel(),
      timeOfDay: this.timeOfDay.currentTime,
      mission: this.missionDirector.currentMission
    });
  }

  private render(): void {
    this.renderer.render(this.entityManager, this.weather.getAtmosphericState());
  }
}
