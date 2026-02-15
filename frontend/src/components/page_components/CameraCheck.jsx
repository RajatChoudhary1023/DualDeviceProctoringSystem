import { useRef, useState, useEffect } from "react";

export default function CameraCheck({ onComplete }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const completedRef = useRef(false);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setLoading(false);

          if (!completedRef.current) {
            completedRef.current = true;
            onComplete?.();
          }
        }
      } catch (err) {
        setError("Unable to access camera. Please allow camera permission.");
        setLoading(false);
      }
    };

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        console.log("Camera stopped");
      }
    };
  }, [onComplete]);

  return (
<div className="flex! flex-col! justify-between!">

  {/* Heading - Left Aligned */}
  <div className="flex! flex-col! mb-6! justify-between!">
    <h2 className="text-xl! font-bold! text-gray-900!">
      Camera Check
    </h2>
    <p className="text-sm! text-gray-600! mt-1!">
      Make sure your camera is working properly. Your face should be clearly visible and well-lit.
    </p>
  </div>

  {/* Centered Content Container */}
  <div className="flex! flex-col! items-center!">
    
    {/* Error Alert */}
    {error && (
      <div className="flex! items-center! gap-3!  border! border-red-300! text-red-700! px-4! py-3! rounded-md! w-full! max-w-2xl!">
        <div className="w-4! h-4! bg-red-500! rounded-full! shrink-0!"></div>
        <span className="text-sm!">{error}</span>
      </div>
    )}

    {/* Camera Box */}
    <div className={`relative! border-2! border-dashed! border-purple-400! rounded-md! overflow-hidden! w-full! max-w-2xl! aspect-video! bg-black! flex! items-center! justify-center! ${error ? 'mt-4!' : ''}`}>
      
      {/* Loading Spinner */}
      {loading && !error && (
        <div className="flex! flex-col! items-center! gap-2!">
          <div className="w-6! h-6! border-4! border-purple-400! border-t-transparent! rounded-full! animate-spin!"></div>
          <p className="text-sm! text-gray-300!">Initializing camera…</p>
        </div>
      )}

      {/* Video Feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute! top-0! left-0! w-full! h-full! object-cover! scale-x-[-1]!"
      />
    </div>

    {/* Bottom Note */}
    <p className="text-xs! text-gray-500! text-center! mt-4!">
      Center your face within the frame and avoid strong backlighting.
    </p>
  </div>

</div>

  );
}
