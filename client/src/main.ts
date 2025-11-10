import { GameApplication } from '@core/app/GameApplication';
import { Logger } from '@core/utils/Logger';

document.body.style.margin = '0';
document.body.style.backgroundColor = '#000';

const canvas = document.createElement('canvas');
canvas.id = 'game-canvas';
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.display = 'block';
document.body.appendChild(canvas);

const logger = new Logger('Bootstrap');

async function bootstrap(): Promise<void> {
  try {
    const app = new GameApplication(canvas);
    await app.start();
  } catch (error) {
    logger.error('Failed to boot the game application', error);
  }
}

void bootstrap();
