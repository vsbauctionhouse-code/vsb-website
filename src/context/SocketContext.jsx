// import React, { createContext, useContext, useEffect } from 'react';
// import { socket } from '../services/socket/socketconfig';

// const SocketContext = createContext(socket);

// export const SocketProvider = ({ children }) => {
//   useEffect(() => {
//     console.log('[Socket] Initializing connection...');

//     const handleConnect = () => {
//       console.log('[Socket] Connected successfully! ID:', socket.id);
//     };

//     const handleDisconnect = (reason) => {
//       console.warn('[Socket] Disconnected. Reason:', reason);
//     };

//     const handleConnectError = (error) => {
//       console.error('[Socket] Connection error:', error.message);
//     };

//     // Client-side event listeners
//     socket.on('connect', handleConnect);
//     socket.on('disconnect', handleDisconnect);
//     socket.on('connect_error', handleConnectError);

//     // Manually initiate connection because autoConnect is set to false
//     if (!socket.connected) {
//       socket.connect();
//     }

   
//   }, []);

//   return (
//     <SocketContext.Provider value={socket}>
//       {children}
//     </SocketContext.Provider>
//   );
// };

// export const useSocket = () => useContext(SocketContext);