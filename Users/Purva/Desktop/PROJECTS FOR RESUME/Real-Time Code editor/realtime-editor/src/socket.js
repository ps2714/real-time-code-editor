// import { io } from 'socket.io-client';

// export const initSocket = async () => {
//     const options = {
//         'force new connection': true,
//         reconnectionAttempt: 'Infinity',
//         timeout: 10000,
//         transports: ['websocket'],
//     };
//     return io(process.env.REACT_APP_BACKEND_URL, options);
// };
// socket.js
// import { io } from "socket.io-client";

// let socket;

// export const initSocket = () => {
//   if (!socket) {
//     // Must be the Socket.IO client instance
//     socket = io("http://localhost:5000"); 
//   }
//   return socket; // returns the actual socket object
// };


import { io } from 'socket.io-client';

export const initSocket = async () => {
    const options = {
        'force new connection': true,
        reconnectionAttempt: 'Infinity',
        timeout: 10000,
        transports: ['websocket'],
    };
    return io(process.env.REACT_APP_BACKEND_URL, options);
}