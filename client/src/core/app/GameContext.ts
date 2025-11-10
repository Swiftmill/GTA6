import { GameLoop } from '../loop/GameLoop';
import { Renderer } from '../rendering/Renderer';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { AudioManager } from '../audio/AudioManager';
import { InputManager } from '../input/InputManager';
import { NetworkClient } from '../net/NetworkClient';
import { WorldStreamer } from '../world/WorldStreamer';
import { HudManager } from '../ui/HudManager';
import { EntityManager } from '../ecs/EntityManager';
import { WeatherSystem } from '../world/WeatherSystem';
import { TimeOfDay } from '../world/TimeOfDay';
import { MissionDirector } from '../world/MissionDirector';
import { SimulationClock } from '../loop/SimulationClock';

export interface GameContext {
  loop: GameLoop;
  renderer: Renderer;
  physics: PhysicsWorld;
  audio: AudioManager;
  input: InputManager;
  network: NetworkClient;
  worldStreamer: WorldStreamer;
  hud: HudManager;
  entityManager: EntityManager;
  weather: WeatherSystem;
  timeOfDay: TimeOfDay;
  missionDirector: MissionDirector;
  clock: SimulationClock;
}
