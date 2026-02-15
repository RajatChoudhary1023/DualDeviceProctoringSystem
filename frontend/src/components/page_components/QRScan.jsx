import QRCode from "react-qr-code";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect,useState } from "react";

const BaseURL="855a-2401-4900-8858-e159-f1e6-fd42-375-d420.ngrok-free.app";

const instructions = [
  "Scan the QR code using your mobile phone.",
  "Dual device proctoring: Both devices will be monitored.",
  "If your mobile device is turned off or loses connection, the test may be terminated.",
  "Keep both devices active and stable during the entire test.",
  "Do not switch mobile devices or reconnect mid-test.",
];

export default function QRScan({ onComplete }) {
const [sessionId, setSessionId] = useState(null);
const [mobileConnected, setMobileConnected] = useState(false);
const [ws, setWs] = useState(null);
// useEffect(() => {
//   const socket = new WebSocket(`wss://${BaseURL}`);

//   socket.onopen = () => {
//     socket.send(JSON.stringify({ type: "JOIN_LAPTOP" }));
//   };

//   socket.onmessage = (event) => {
//     const data = JSON.parse(event.data);

//     if (data.type === "SESSION_CREATED") {
//       setSessionId(data.sessionId);
//     }

//     if (data.type === "MOBILE_CONNECTED") {
//       setMobileConnected(true);
//       onComplete();
//     }
//     if (data.type === "MOBILE_DISCONNECTED") {
//       setMobileConnected(false);
//     }


//   };

//   setWs(socket);

//   return () => socket.close();
// }, []);

useEffect(() => {
  const socket = new WebSocket(`wss://${BaseURL}`);

  socket.onopen = () => {
    console.log("Connected to WS");
    socket.send(JSON.stringify({ type: "JOIN_LAPTOP" }));
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "SESSION_CREATED") setSessionId(data.sessionId);
    if (data.type === "MOBILE_CONNECTED") {
      setMobileConnected(true);
      onComplete();
    }
    if (data.type === "MOBILE_DISCONNECTED") {
      setMobileConnected(false);
      onComplete(false);
    } 
    if (data.type === "FRAME_VIOLATION") {
      // alert("Mobile framing violation detected!");
      console.log("Mobile framing violation detected!")
    }
    if (data.type === "HAND_VIOLATION") {
      // alert("Hands not visible on mobile camera!");
      console.log("Hands not visible on mobile camera!")
    }
    if (data.type === "PHONE_DETECTED") {
      alert("Second phone detected near laptop!");
    }


  };

  setWs(socket);
  return () => socket.close();
}, []);


  return (
<div className="flex! flex-col! gap-8!">
  
  {/* Header */}
  <div>
    <h2 className="text-xl! font-bold! text-gray-900!">
      QR Scan
    </h2>
    <p className="text-sm! text-gray-600! mt-1!">
      Use your mobile device to scan the QR code below and ensure it remains active.
    </p>
  </div>

      <div className="mt-4 text-center">
        {!mobileConnected && (
          <p className="text-yellow-600 text-sm">
            Waiting for mobile device to connect...
          </p>
        )}

        {mobileConnected && (
          <p className="text-green-600 text-sm font-semibold">
            Mobile Connected ✅
          </p>
        )}
      </div>

  {/* QR + Instructions */}
  <div className="flex! flex-col! md:flex-row! gap-8!">
        <div className="flex-1! border-2! border-dashed! border-purple-400! rounded-md! p-6! bg-gray-50! flex! flex-col! items-center! justify-center!">

          {!sessionId && (
            <p className="text-gray-500 text-sm">
              Creating secure session...
            </p>
          )}

          {sessionId && (
            <>
              <QRCode
                value={`https://${BaseURL}/mobile/${sessionId}`}
                size={220}
              />
              <p className="text-sm text-gray-500 mt-4 text-center">
                Scan this QR code with your mobile device
              </p>
            </>
          )}

        </div>


    {/* Instructions Box */}
    <div className="flex-1! border! border-gray-200! rounded-md! bg-gray-50! p-6! flex! flex-col! gap-4!">
      <h3 className="text-md! font-semibold! text-gray-800!">
        Instructions
      </h3>

      {instructions.map((item, index) => (
        <div key={index} className="flex! items-start! gap-3!">
          <FaCheckCircle
            className="text-green-500! mt-1! shrink-0!"
            size={18}
          />
          <p className="text-sm! text-gray-700!">
            {item}
          </p>
        </div>
      ))}
    </div>

  </div>

  {/* Footer Note */}
  <p className="text-xs! text-gray-500! text-center!">
    Failure to follow these instructions may result in termination of the test session.
  </p>
</div>

  );
}
