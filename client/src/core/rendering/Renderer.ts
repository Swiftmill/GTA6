import {
  AmbientLight,
  Color,
  FogExp2,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  DirectionalLight,
  sRGBEncoding
} from 'three';
import type { Object3D } from 'three';
import type { EntityManager } from '../ecs/EntityManager';
import { Logger } from '../utils/Logger';
import type { AtmosphericState } from '../world/WeatherSystem';

export class Renderer {
  private readonly logger = new Logger('Renderer');
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera: PerspectiveCamera;
  private readonly sunLight = new DirectionalLight(0xffffff, 1.2);
  private readonly ambientLight = new AmbientLight(0xffffff, 0.3);

  public constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.outputEncoding = sRGBEncoding;
    this.camera = new PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 2000);
    this.scene.background = new Color('#0b0d12');
    this.scene.add(this.sunLight);
    this.scene.add(this.ambientLight);
    this.sunLight.position.set(50, 100, 25);
    this.sunLight.castShadow = true;
  }

  public async initialize(): Promise<void> {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.logger.info('Renderer initialized');
  }

  public render(entityManager: EntityManager, atmosphericState: AtmosphericState): void {
    this.applyAtmosphere(atmosphericState);
    this.renderer.render(this.scene, this.camera);
  }

  public getScene(): Scene {
    return this.scene;
  }

  public getCamera(): PerspectiveCamera {
    return this.camera;
  }

  private applyAtmosphere(state: AtmosphericState): void {
    this.scene.fog = new FogExp2(state.fogColor.getHex(), state.fogDensity);
    this.scene.background = state.skyColor;
    this.sunLight.intensity = state.sunIntensity;
    this.sunLight.position.copy(state.sunDirection.clone().multiplyScalar(200));
    this.ambientLight.intensity = state.ambientIntensity;
  }

  private resize(): void {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  public debugAdd(object3D: Object3D): void {
    this.scene.add(object3D);
  }

  public focusCamera(position: Vector3): void {
    this.camera.position.lerp(position.clone().add(new Vector3(0, 5, -10)), 0.1);
    this.camera.lookAt(position);
  }
}
