import { Color, Vector3 } from 'three';
import type { TimeOfDay } from './TimeOfDay';

export type WeatherType = 'clear' | 'rain' | 'storm' | 'fog';

export interface AtmosphericState {
  weather: WeatherType;
  fogColor: Color;
  fogDensity: number;
  skyColor: Color;
  sunDirection: Vector3;
  sunIntensity: number;
  ambientIntensity: number;
}

export class WeatherSystem {
  private currentWeather: WeatherType = 'clear';
  private transitionTimer = 0;
  private sunAngle = Math.PI / 2;

  public update(deltaTime: number, timeOfDay: TimeOfDay): void {
    this.transitionTimer -= deltaTime;
    if (this.transitionTimer <= 0) {
      this.transitionTimer = 60;
      this.rollNextWeather();
    }

    this.sunAngle = (timeOfDay.currentTime / 24) * Math.PI * 2;
  }

  public getAtmosphericState(): AtmosphericState {
    const sunDirection = new Vector3(
      Math.cos(this.sunAngle) * 0.4,
      Math.sin(this.sunAngle),
      Math.sin(this.sunAngle) * 0.3
    ).normalize();
    const skyColor = new Color(this.currentWeather === 'storm' ? '#1b1f3a' : '#4c6fcb');
    const fogDensityMap: Record<WeatherType, number> = {
      clear: 0.0008,
      rain: 0.0015,
      storm: 0.0025,
      fog: 0.0045
    };

    return {
      weather: this.currentWeather,
      fogColor: new Color('#32415c'),
      fogDensity: fogDensityMap[this.currentWeather],
      skyColor,
      sunDirection,
      sunIntensity: this.currentWeather === 'storm' ? 0.4 : 1,
      ambientIntensity: this.currentWeather === 'fog' ? 0.6 : 0.9
    };
  }

  private rollNextWeather(): void {
    const sequence: WeatherType[] = ['clear', 'rain', 'fog', 'storm'];
    const nextIndex = (sequence.indexOf(this.currentWeather) + 1) % sequence.length;
    this.currentWeather = sequence[nextIndex];
  }
}
