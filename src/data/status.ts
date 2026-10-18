import { server } from './server';

export interface ServerStatus {
  label: string;
  players: number | null;
  capacity: number | null;
  demo: boolean;
}

// Replace this provider with validated API data when a public status service is chosen.
export function getServerStatus(): ServerStatus {
  return server.statusMode === 'demo'
    ? {
        label: 'Demo · Online',
        players: 7,
        capacity: server.maxPlayers ?? 20,
        demo: true,
      }
    : {
        label: 'Status unavailable',
        players: null,
        capacity: server.maxPlayers,
        demo: false,
      };
}

export const status = getServerStatus();
