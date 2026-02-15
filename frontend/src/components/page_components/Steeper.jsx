import { useState } from "react";
import CameraCheck from "./CameraCheck";
import MicCheck from "./MicCheck";
import QRScan from "./QRScan";
import Finalinstructions from "./Finalinstructions";
import {
  FaCamera,
  FaMicrophone,
  FaQrcode,
  FaClipboardCheck
} from "react-icons/fa";

const steps = [
  { title: "Camera Check", icon: <FaCamera /> },
  { title: "Microphone Check", icon: <FaMicrophone /> },
  { title: "QR Scan", icon: <FaQrcode /> },
  { title: "Final Instructions", icon: <FaClipboardCheck /> },
];

export default function Stepper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepComplete, setStepComplete] = useState(
    new Array(steps.length).fill(false)
  );

  const markStepComplete = (index) => {
    setStepComplete((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <CameraCheck onComplete={() => markStepComplete(0)} />;
      case 1:
        return <MicCheck onComplete={() => markStepComplete(1)} />;
      case 2:
        return <QRScan onComplete={() => markStepComplete(2)} />;
      case 3:
        return <Finalinstructions onComplete={() => markStepComplete(3)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen! bg-linear-to-br! px-4! pt-5!">
      <div className=" mx-auto!">
        
        {/* Step Progress Header */}
        <div className="">
          <div className="flex! items-center! justify-between! relative!">
            {steps.map((step, index) => (
              <div key={index} className="flex-1! relative!">
                
                {/* Connector Line */}
                {index !== steps.length - 1 && (
                  <div 
                    className={`absolute! top-5! left-[calc(50%+20px)]! right-[calc(-50%+20px)]! h-0.5! transition-all! duration-500!
                      ${stepComplete[index] ? "bg-purple-600!" : "bg-gray-200!"}`}
                  />
                )}

                {/* Step Circle Container */}
                <div className="relative! flex! flex-col! items-center!">
<div
  className={`w-10! h-10! flex! items-center! justify-center! rounded-full! font-semibold! text-sm! transition-all! duration-300! relative! z-10!
    ${
      currentStep === index
        ? "bg-purple-600! text-white! ring-4! ring-purple-100! scale-110!"
        : stepComplete[index]
        ? "bg-green-500! text-white!"
        : "bg-white! text-gray-400! border-2! border-gray-200!"
    }`}
>
  {steps[index].icon}

                    {/* {stepComplete[index] ? (
                      <svg className="w-5! h-5!" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      index + 1
                    )} */}
                  </div>

                  {/* Step Title */}
                  <p className={`mt-3! text-xs! md:text-sm! font-medium! transition-colors! duration-300! text-center!
                    ${currentStep === index ? "text-purple-700!" : "text-gray-600!"}`}>
                    {step.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content Card */}
        <div className="p-6! md:p-8! min-h-100!">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex! justify-center! gap-3!">
          {currentStep > 0 && (
            <button
              onClick={handlePrev}
              className="px-6! py-2.5! rounded-lg! border-2! border-gray-300! bg-white! text-gray-700! font-medium! hover:bg-gray-50! hover:border-gray-400! transition-all! duration-200! shadow-sm! cursor-pointer!"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </span>
            </button>
          )}

          {currentStep < steps.length - 1 && (
            <button
              onClick={handleNext}
              disabled={!stepComplete[currentStep]}
              className={`px-6! py-2.5! rounded-lg! font-medium! transition-all! duration-200! shadow-sm!
                ${
                  stepComplete[currentStep]
                    ? "bg-purple-600! text-white! hover:bg-purple-700! hover:shadow-md! cursor-pointer!"
                    : "bg-gray-200! text-gray-400! cursor-not-allowed!"
                }`}
            >
              <span className="flex items-center gap-2">
                Next
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
