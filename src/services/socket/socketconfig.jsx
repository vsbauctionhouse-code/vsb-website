import { io } from 'socket.io-client';

// const URL = 'https://api.vsbauctionhouse.online';
// const URL = 'https://api.vsbauctionhouse.online';



export const socket = io(URL, {
  // Connection behavior
  autoConnect: true,           // set to false if you want to call socket.connect() manually after login
  transports: ['websocket'],   // skip long-polling fallback
  upgrade: false,               // not needed since we're websocket-only

  // Reconnection settings
  reconnection: true,
  reconnectionAttempts: 10,     // stop retrying after this many tries
  reconnectionDelay: 1000,      // start with 1s delay
  reconnectionDelayMax: 5000,   // cap delay growth at 5s
  randomizationFactor: 0.5,     // jitter to avoid thundering herd on reconnect

  // Timeouts
  timeout: 20000,               // ms to wait for connection before erroring

  // Auth — re-evaluated on every (re)connect
  auth: (cb) => {
    cb({
      token: localStorage.getItem('token') || ''
    });
  }
});

