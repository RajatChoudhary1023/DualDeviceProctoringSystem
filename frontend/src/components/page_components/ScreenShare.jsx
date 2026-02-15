import { useRef, useState, useEffect } from "react";
import {
  Box,
  VStack,
  Text,
  Spinner,
  Alert,
  AlertDescription,
  Button,
} from "@chakra-ui/react";
import { FaDesktop, FaStopCircle } from "react-icons/fa";
// export default function ScreenShare({ onComplete }) {
//   const streamRef = useRef(null);
//   const completedRef = useRef(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [sharing, setSharing] = useState(false);

//   const startScreenShare = async () => {
//     try {
//       setError(null);
//       setLoading(true);

//       const stream = await navigator.mediaDevices.getDisplayMedia({
//         video: true,
//       });

//       streamRef.current = stream;
//       setSharing(true);
//       setLoading(false);

//       // Call onComplete when screen sharing STARTS
//       if (!completedRef.current) {
//         completedRef.current = true;
//         onComplete?.();
//       }

//       // User manually stops sharing from browser UI
//       stream.getVideoTracks()[0].onended = () => {
//         stopScreenShare();
//       };
//     } catch (err) {
//       setLoading(false);
//       setError("Screen sharing was cancelled or blocked.");
//     }
//   };

//   const stopScreenShare = () => {
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach((track) => track.stop());
//       streamRef.current = null;
//     }

//     setSharing(false);
//   };

//   useEffect(() => {
//     return () => {
//       if (streamRef.current) {
//         streamRef.current.getTracks().forEach((track) => track.stop());
//       }
//     };
//   }, []);

//   return (
//     <VStack spacing={5} align="stretch">
//       <Box>
//         <Text fontSize="xl" fontWeight="bold">
//           Screen Share
//         </Text>
//         <Text fontSize="sm" color="gray.600" mt={1}>
//           Start screen sharing and keep it enabled for the entire duration of the test.
//         </Text>
//       </Box>

//       {error && (
//         <Alert status="error" borderRadius="md">
//           <AlertDescription>{error}</AlertDescription>
//         </Alert>
//       )}

//       <Box
//         border="2px dashed"
//         borderColor="purple.400"
//         borderRadius="md"
//         p={8}
//         mx="auto"
//         width="100%"
//         maxW="480px"
//         textAlign="center"
//         mt={39}>
//         {loading && (
//           <VStack spacing={2}>
//             <Spinner color="purple.400" />
//             <Text fontSize="sm" color="gray.500">
//               Waiting for screen selection…
//             </Text>
//           </VStack>
//         )}

//         {!loading && !sharing && (
//           <Button colorScheme="purple" onClick={startScreenShare}>
//             Start Screen Share
//           </Button>
//         )}

//         {sharing && (
//           <Button
//             colorScheme="red"
//             variant="outline"
//             onClick={stopScreenShare}
//           >
//             Stop Screen Share
//           </Button>
//         )}
//       </Box>

//       <Text fontSize="xs" color="gray.500" textAlign="center">
//         Screen sharing is used only for live monitoring and is not recorded.
//       </Text>
//     </VStack>
//   );
// }


export default function ScreenShare({ onStart }) {
  const streamRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState(null);

  const startScreenShare = async () => {
    try {
      setLoading(true);
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      streamRef.current = stream;
      setSharing(true);
      setLoading(false);

      // Trigger the callback as soon as sharing starts
      onStart?.();

      // Detect when user stops sharing
      stream.getVideoTracks()[0].onended = () => {
        setSharing(false);
      };
    } catch (err) {
      setError("Screen sharing was cancelled or blocked.");
      setLoading(false);
    }
  };

  const stopScreenShare = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setSharing(false);
  };

  return (
    <VStack spacing={5} align="stretch">
      <Box>
        <Text fontSize="xl" fontWeight="bold">Screen Share</Text>
        <Text fontSize="sm" color="gray.600" mt={1}>
          Start screen sharing and keep it enabled for the entire duration of the test.
        </Text>
      </Box>

      {error && (
        <Alert status="error" borderRadius="md">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Box
        border="2px dashed"
        borderColor="purple.400"
        borderRadius="md"
        p={8}
        mx="auto"
        width="100%"
        maxW="480px"
        textAlign="center"
        mt={6}
      >
        {loading && (
          <VStack spacing={2}>
            <Spinner color="purple.400" />
            <Text fontSize="sm" color="gray.500">Waiting for screen selection…</Text>
          </VStack>
        )}

        {!loading && !sharing && (
          <Button colorScheme="purple" onClick={startScreenShare} leftIcon={<FaDesktop />}>
            Start Screen Share
          </Button>
        )}

        {sharing && (
          <Button colorScheme="red" variant="outline" onClick={stopScreenShare} leftIcon={<FaStopCircle />}>
            Stop Screen Share
          </Button>
        )}
      </Box>

      <Text fontSize="xs" color="gray.500" textAlign="center">
        Screen sharing is used only for live monitoring and is not recorded.
      </Text>
    </VStack>
  );
}
