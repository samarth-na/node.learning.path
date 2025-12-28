const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

let counter = 0;

// Broadcast the counter to all clients every second

setInterval(() => {
    counter++;
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(`Counter: ${counter}`);
        }
    });
}, 1000);

wss.on("connection", (ws) => {
    console.log("New client connected!");
    ws.send(`Counter: ${counter}`); // Send current counter value immediately

    ws.on("close", () => {
        console.log("Client disconnected.");
    });
});

console.log("WebSocket server running on ws://localhost:8080");
