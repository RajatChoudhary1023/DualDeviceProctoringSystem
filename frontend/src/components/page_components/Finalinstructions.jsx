// import { useState } from "react";
// import {
//   Box,
//   VStack,
//   Text,
//   HStack,
//   Stack,
//   Button,
// } from "@chakra-ui/react";
// import { FaCheckCircle } from "react-icons/fa";
// import ScreenShare from "./ScreenShare";
// import { useNavigate } from "react-router-dom";


// export default function FinalInstructions({ onComplete }) {
//   const [screenShareDone, setScreenShareDone] = useState(false);

//   const instructions = [
//     "Ensure you are in a quiet, well-lit environment with minimal distractions.",
//     "Keep your camera and microphone enabled for the duration of the test.",
//     "Do not switch tabs, minimize the browser, or use external devices unless instructed.",
//     "Make sure your internet connection is stable before you begin.",
//     "Read each question carefully and manage your time wisely.",
//   ];

//   const handleScreenShareComplete = () => {
//     setScreenShareDone(true);
//   };

//   const handleStartTest = () => {
//     onComplete?.();
//     navigate("/test"); 
//   };
//   const navigate = useNavigate();

//   return (
//     <VStack spacing={8} align="stretch">
//       {/* Header */}
//       <Box>
//         <Text fontSize="xl" fontWeight="bold">
//           Final Instructions
//         </Text>
//         <Text fontSize="md" color="gray.600" mt={1}>
//           Please review the instructions and verify screen sharing before starting.
//         </Text>
//       </Box>

//       {/* Side-by-side content */}
//       <Stack
//         direction={{ base: "column", md: "row" }}
//         spacing={8}
//         align="stretch"
//       >
//         {/* Instructions */}
//         <VStack
//           flex={1}
//           spacing={4}
//           align="stretch"
//           border="1px solid"
//           borderColor="gray.200"
//           borderRadius="md"
//           bg="gray.50"
//           p={6}
//         >
//           <Text fontSize="md" fontWeight="semibold">
//             Instructions
//           </Text>

//           {instructions.map((item, index) => (
//             <HStack key={index} align="start" spacing={3}>
//               <Box color="green.500" mt="1" flexShrink={0}>
//                 <FaCheckCircle size={18} />
//               </Box>
//               <Text fontSize="sm">{item}</Text>
//             </HStack>
//           ))}
//         </VStack>

//         {/* Screen Share */}
//         <Box
//           flex={1}
//           border="1px solid"
//           borderColor="gray.200"
//           borderRadius="md"
//           p={6}
//           display="flex"
//           flexDirection="column"
//           justifyContent="center"
//         >
//         <ScreenShare onStart={() => setScreenShareDone(true)} />
//         </Box>
//       </Stack>

//       {/* Footer */}
//       <VStack spacing={2} align="center">
//         <Text fontSize="sm" color="gray.600" textAlign="center">
//           Once you start, the test timer will begin and cannot be paused.
//         </Text>
//         <Text fontSize="lg" fontWeight="bold" color="purple.500">
//           Best of luck! 🍀
//         </Text>
//       </VStack>

//       {/* Start Test Button */}
//       <Box textAlign="center">
//         <Button
//           colorScheme="purple"
//           size="lg"
//           px={8}
//           mt={6}
//           isDisabled={!screenShareDone}
//           onClick={handleStartTest}
//           _disabled={{
//             bg: "gray.300",
//             color: "gray.500",
//             cursor: "not-allowed",
//             opacity: 0.6,
//           }}
//         >
//           Start Test
//         </Button>
//       </Box>
//     </VStack>
//   );
// }

import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import ScreenShare from "./ScreenShare";
import { useNavigate } from "react-router-dom";
import { FaPlay } from "react-icons/fa";

export default function FinalInstructions({ onComplete }) {
  const [screenShareDone, setScreenShareDone] = useState(false);
  const navigate = useNavigate();

  const instructions = [
    "Ensure you are in a quiet, well-lit environment with minimal distractions.",
    "Keep your camera and microphone enabled for the duration of the test.",
    "Do not switch tabs, minimize the browser, or use external devices unless instructed.",
    "Make sure your internet connection is stable before you begin.",
    "Read each question carefully and manage your time wisely.",
  ];

  const handleStartTest = () => {
    onComplete?.();
    navigate("/test");
  };

  return (
<div className="flex! flex-col! gap-8!">
  
  {/* Header */}
  <div>
    <h2 className="text-xl! font-bold! text-gray-900!">
      Final Instructions
    </h2>
    <p className="text-md! text-gray-600! mt-1!">
      Please review the instructions and verify screen sharing before starting.
    </p>
  </div>

  {/* Side-by-side layout */}
  <div className="flex! flex-col! md:flex-row! gap-8!">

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

    {/* Screen Share Box */}
    <div className="flex-1! border! border-gray-200! rounded-md! p-6! flex! flex-col! justify-center!">
      <ScreenShare onStart={() => setScreenShareDone(true)} />
    </div>
  </div>

  {/* Footer */}
  <div className="flex! flex-col! items-center! gap-2!">
    <p className="text-sm! text-gray-600! text-center!">
      Once you start, the test timer will begin and cannot be paused.
    </p>
    <p className="text-lg! font-bold! text-purple-600!">
      Best of luck! 🍀
    </p>
  </div>

  {/* Start Button */}
  <div className="text-center!">
        <button
          onClick={handleStartTest}
          disabled={!screenShareDone}
          className={`mt-6! px-8! py-3! rounded-lg! text-lg! font-medium! transition!
    ${screenShareDone
              ? "bg-purple-600! text-white! hover:bg-purple-700! cursor-pointer!"
              : "bg-gray-300! text-gray-500! cursor-not-allowed! opacity-60!"
            }`}
        >
          <FaPlay size={15} className="inline-block! mr-2! mb-1!" />
          Start Test
        </button>
  </div>
</div>

  );
}
