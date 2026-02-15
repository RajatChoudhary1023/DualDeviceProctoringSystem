// import { useRef, useState, useEffect } from "react";
// import {
//   Box,
//   VStack,
//   Text,
//   Spinner,
//   Alert,
//   AlertDescription,
//   Button,
//   HStack,
// } from "@chakra-ui/react";

// export default function MicCheck({ onComplete }) {
//   const streamRef = useRef(null);
//   const mediaRecorderRef = useRef(null);
//   const audioChunksRef = useRef([]);
//   const completedRef = useRef(false);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [recording, setRecording] = useState(false);
//   const [audioUrl, setAudioUrl] = useState(null);

//   useEffect(() => {
//     const startMic = async () => {
//       try {
//         const stream = await navigator.mediaDevices.getUserMedia({
//           audio: true,
//           video: false,
//         });

//         streamRef.current = stream;
//         setLoading(false);
//       } catch (err) {
//         setError("Unable to access microphone. Please allow microphone permission.");
//         setLoading(false);
//       }
//     };

//     startMic();

//     return () => {
//       if (streamRef.current) {
//         streamRef.current.getTracks().forEach((track) => track.stop());
//         console.log("Microphone stopped");
//       }
//     };
//   }, []);

//   const startRecording = () => {
//     if (!streamRef.current) return;

//     audioChunksRef.current = [];
//     const mediaRecorder = new MediaRecorder(streamRef.current);
//     mediaRecorderRef.current = mediaRecorder;

//     mediaRecorder.ondataavailable = (event) => {
//       audioChunksRef.current.push(event.data);
//     };

//     // mediaRecorder.onstop = () => {
//     //   const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
//     //   const url = URL.createObjectURL(blob);
//     //   setAudioUrl(url);

//     //   if (!completedRef.current) {
//     //     completedRef.current = true;
//     //     onComplete?.();
//     //   }
//     // };

//     mediaRecorder.onstop = () => {
//       const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
//       const url = URL.createObjectURL(blob);
//       setAudioUrl(url);

//       if (!completedRef.current) {
//         completedRef.current = true;
//         console.log("🎤 MicCheck completed");
//         onComplete?.();
//       }
//     }

//       mediaRecorder.start();
//       setRecording(true);
//     };

//     const stopRecording = () => {
//       mediaRecorderRef.current?.stop();
//       setRecording(false);
//     };

//       const handleRecordToggle = () => {
//     if (!recording) {
//       startRecording();
//     } else {
//       stopRecording();

//       // mark mic step complete ONCE
//       if (!completedRef.current) {
//         completedRef.current = true;
//         onComplete?.();
//       }
//     }
//   };
//     return (
//       <VStack spacing={5} align="stretch">
//         <Box>
//           <Text fontSize="xl" fontWeight="bold">
//             Microphone Check
//           </Text>
//           <Text fontSize="sm" color="gray.600" mt={1}>
//             Please read the sample text below to test your microphone.
//           </Text>
//         </Box>

//         {error && (
//           <Alert status="error" borderRadius="md">
//             <AlertDescription>{error}</AlertDescription>
//           </Alert>
//         )}

//         <Box
//           border="2px dashed"
//           borderColor="purple.400"
//           borderRadius="md"
//           p={6}
//           bg="gray.50"
//         >
//           {loading && !error ? (
//             <VStack spacing={2}>
//               <Spinner color="purple.400" />
//               <Text fontSize="sm" color="gray.500">
//                 Initializing microphone…
//               </Text>
//             </VStack>
//           ) : (
//             <VStack spacing={4}>
//               <Text fontSize="md" fontStyle="italic" textAlign="center">
//                 “The quick brown fox jumps over the lazy dog.
//                 This is a microphone test.”
//               </Text>

//                 <HStack spacing={3}>
//                   <Button
//                     colorScheme={recording ? "red" : "purple"}
//                     onClick={handleRecordToggle}
//                   >
//                     {recording ? "Stop Recording" : "Start Recording"}
//                   </Button>
//                 </HStack>


//               {audioUrl && (
//                 <Box width="100%">
//                   <Text fontSize="sm" mb={1}>
//                     Playback:
//                   </Text>
//                   <audio controls src={audioUrl} style={{ width: "100%" }} />
//                 </Box>
//               )}
//             </VStack>
//           )}
//         </Box>

//         <Text fontSize="xs" color="gray.500" textAlign="center">
//           Speak clearly and avoid background noise.
//         </Text>
//       </VStack>
//     );
//   }

import { useRef, useState, useEffect } from "react";
import { FaMicrophone, FaStop } from "react-icons/fa";

export default function MicCheck({ onComplete }) {
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const completedRef = useRef(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    const startMic = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: false,
        });

        streamRef.current = stream;
        setLoading(false);
      } catch (err) {
        setError(
          "Unable to access microphone. Please allow microphone permission."
        );
        setLoading(false);
      }
    };

    startMic();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        console.log("Microphone stopped");
      }
    };
  }, []);

  const startRecording = () => {
    if (!streamRef.current) return;

    audioChunksRef.current = [];
    const mediaRecorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);

      if (!completedRef.current) {
        completedRef.current = true;
        console.log("🎤 MicCheck completed");
        onComplete?.();
      }
    };

    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const handleRecordToggle = () => {
    if (!recording) {
      startRecording();
    } else {
      stopRecording();
    }
  };

  return (
<div className="flex! flex-col! gap-5!">
  
  {/* Heading */}
  <div>
    <h2 className="text-xl! font-bold! text-gray-900!">
      Microphone Check
    </h2>
    <p className="text-sm! text-gray-600! mt-1!">
      Please read the sample text below to test your microphone.
    </p>
  </div>

  {/* Error Alert */}
  {error && (
    <div className="bg-red-50! border! border-red-300! text-red-700! px-4! py-3! rounded-md! text-sm!">
      {error}
    </div>
  )}

  {/* Main Box */}
  <div className="border-2! border-dashed! border-purple-400! rounded-md! p-6! bg-gray-50!">
    
    {loading && !error ? (
      <div className="flex! flex-col! items-center! gap-2!">
        <div className="w-6! h-6! border-4! border-purple-400! border-t-transparent! rounded-full! animate-spin!"></div>
        <p className="text-sm! text-gray-500!">
          Initializing microphone…
        </p>
      </div>
    ) : (
      <div className="flex! flex-col! items-center! gap-4!">

        {/* Sample Text */}
        <p className="text-md! italic! text-center! text-gray-800!">
          “The quick brown fox jumps over the lazy dog.
          This is a microphone test.”
        </p>

        {/* Record Button */}
              <button
                onClick={handleRecordToggle}
                className={`px-5! py-2! rounded-lg! font-medium! transition! cursor-pointer!
    ${recording
                    ? "bg-red-500! text-white! hover:bg-red-600!"
                    : "bg-purple-600! text-white! hover:bg-purple-700!"
                  }`}
              >
                {recording ? (
                  <>
                    <FaStop className="inline-block! mr-2!" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <FaMicrophone className="inline-block! mr-2!" />
                    Start Recording
                  </>
                )}
              </button>

        {/* Playback */}
        {audioUrl && (
          <div className="w-full!">
            <p className="text-sm! mb-1! text-gray-700!">Playback:</p>
            <audio controls src={audioUrl} className="w-full!" />
          </div>
        )}
      </div>
    )}
  </div>

  {/* Footer Note */}
  <p className="text-xs! text-gray-500! text-center!">
    Speak clearly and avoid background noise.
  </p>
</div>

  );
}
