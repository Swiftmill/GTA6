import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import { GameLoop } from './game-loop';
import { AntiCheat } from './anti-cheat';
import type { PlayerState } from './types';
import { PlayerRegistry } from './player-registry';

const httpServer = createServer();
const wss = new WebSocketServer({ server: httpServer });
const loop = new GameLoop(60);
const antiCheat = new AntiCheat();
const players = new PlayerRegistry();

wss.on('connection', (socket) => {
  const player = players.createPlayer();
  socket.send(JSON.stringify({ type: 'connected', payload: { id: player.id } }));

  socket.on('message', (data) => {
    try {
      const packet = JSON.parse(data.toString()) as { type: string; payload: unknown };
      if (!antiCheat.validate(packet)) {
        socket.send(JSON.stringify({ type: 'error', payload: 'invalid_payload' }));
        return;
      }

      if (packet.type === 'state:update') {
        players.updatePlayerState(player.id, packet.payload as Partial<PlayerState>);
      }
    } catch (error) {
      socket.send(JSON.stringify({ type: 'error', payload: 'bad_request' }));
    }
  });

  socket.on('close', () => {
    players.removePlayer(player.id);
  });
});

loop.onTick((delta) => {
  const snapshot = players.serialize();
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(
        JSON.stringify({
          type: 'state:snapshot',
          payload: { delta, players: snapshot }
        })
      );
    }
  }
});

httpServer.listen(8080, () => {
  console.log('[Server] listening on :8080');
});
