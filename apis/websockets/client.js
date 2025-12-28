const WebSocket = require("ws");

// Connect to the WebSocket server
const ws = new WebSocket("ws://localhost:8080");

// Handle connection open
ws.on("open", () => {
    console.log("Connected to the server!");

    // Send a message to the server
    ws.send("Hello, Server!");
});

// Handle incoming messages
ws.on("message", (message) => {
    console.log(`Received from server: ${message}`);
});

// Handle connection close
ws.on("close", () => {
    console.log("Disconnected from the server.");
});
