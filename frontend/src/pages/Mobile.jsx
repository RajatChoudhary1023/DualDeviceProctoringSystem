import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

// Laptop: localhost
// Mobile: LAN IP of laptop
const WS_URL = (() => {
  if (window.location.hostname === "localhost") {
    return "ws://localhost:8080"; // local dev: ok to be insecure
  } else {
    return "wss://677b-2401-4900-8fc8-8c3d-4bb-4d61-d5bb-a768.ngrok-free.app"; 
    // <-- ngrok endpoint with wss
  }
})();

export default function Mobile() {
  const { sessionId } = useParams();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(WS_URL);

    socket.onopen = () => {
      console.log("Mobile connected to WS");
      socket.send(JSON.stringify({ type: "JOIN_MOBILE", sessionId }));
      setConnected(true);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Message from WS:", data);
    };

    socket.onerror = (err) => {
      console.error("WebSocket error:", err);
      setConnected(false);
    };

    socket.onclose = () => {
      console.log("WebSocket closed");
      setConnected(false);
    };

    return () => socket.close();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      {connected ? (
        <h1 className="text-green-500 text-2xl font-semibold">
          Mobile Connected ✅
        </h1>
      ) : (
        <h1 className="text-yellow-500 text-2xl font-semibold">
          Connecting...
        </h1>
      )}
    </div>
  );
}
