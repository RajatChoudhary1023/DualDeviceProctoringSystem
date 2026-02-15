const express = require("express");
const path = require("path");
const http = require("http");
const WebSocket = require("ws");
const { v4: uuidv4 } = require("uuid");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const sessions = {};

// // ✅ ADD THIS ROUTE
// app.get("/mobile/:sessionId", (req, res) => {
//   res.send(`
//     <h2>Mobile Connected</h2>
//     <script>
//       const sessionId = "${req.params.sessionId}";
//       const socket = new WebSocket("wss://${req.headers.host}");

//       socket.onopen = () => {
//         socket.send(JSON.stringify({
//           type: "JOIN_MOBILE",
//           sessionId
//         }));
//       };
//     </script>
//   `);
// });
app.get("/mobile/:sessionId", (req, res) => {
  res.sendFile(path.join(__dirname, "mobile.html"));
});

function heartbeat() {
  this.isAlive = true;
}


wss.on("connection", (ws) => {
  ws.isAlive = true;          // ✅ mark connection alive
  ws.on("pong", heartbeat);   // ✅ listen for pong response

  ws.on("message", (message) => {
    const data = JSON.parse(message);

    if (data.type === "JOIN_LAPTOP") {
      const sessionId = uuidv4();
      console.log(sessionId)
      sessions[sessionId] = {
        laptop: ws,
        mobile: null,
      };

      ws.sessionId = sessionId;
      ws.role = "laptop";

      ws.send(JSON.stringify({
        type: "SESSION_CREATED",
        sessionId,
      }));
    }

    if (data.type === "JOIN_MOBILE") {
      const { sessionId } = data;

      if (sessions[sessionId]) {
        sessions[sessionId].mobile = ws;

        ws.sessionId = sessionId;
        ws.role = "mobile";

        sessions[sessionId].laptop.send(
          JSON.stringify({ type: "MOBILE_CONNECTED" })
        );
        // 🔥 ADD THIS
        ws.send(JSON.stringify({ type: "JOIN_SUCCESS" }));
      }
    }
    if (data.type === "FRAME_VIOLATION") {
      const { sessionId } = data;

      if (sessions[sessionId] && sessions[sessionId].laptop) {
        sessions[sessionId].laptop.send(
          JSON.stringify({ type: "FRAME_VIOLATION" })
        );
      }
    }
    if (data.type === "HAND_VIOLATION") {
      const { sessionId } = data;

      if (sessions[sessionId] && sessions[sessionId].laptop) {
        sessions[sessionId].laptop.send(
          JSON.stringify({ type: "HAND_VIOLATION" })
        );
      }
    }
    if (data.type === "PHONE_DETECTED") {
      const { sessionId } = data;

      if (sessions[sessionId] && sessions[sessionId].laptop) {
        sessions[sessionId].laptop.send(
          JSON.stringify({ type: "PHONE_DETECTED" })
        );
      }
    }
  });

  // 🔥 HANDLE DISCONNECT
  ws.on("close", () => {
    const { sessionId, role } = ws;

    if (!sessionId || !sessions[sessionId]) return;

    if (role === "mobile") {
      sessions[sessionId].mobile = null;

      if (sessions[sessionId].laptop) {
        sessions[sessionId].laptop.send(
          JSON.stringify({ type: "MOBILE_DISCONNECTED" })
        );
      }
    }

    if (role === "laptop") {
      delete sessions[sessionId];
    }
  });
});


server.listen(8080, () => {
  console.log("Server running on http://localhost:8080");
});

const interval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) {
      return ws.terminate(); // 🔥 Force close dead connection
    }

    ws.isAlive = false;
    ws.ping(); // send ping
  });
}, 5000); // every 5 seconds
