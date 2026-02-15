import React from "react";

export default function SubmitConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    totalQuestions,
    attemptedCount,
}) {
    if (!isOpen) return null;

    const unattempted = totalQuestions - attemptedCount;

    return (
        <div className="absolute! inset-0! z-50! flex! justify-center! items-start! pt-24!">
            
            {/* 🔹 Background Overlay */}
            <div className="absolute! inset-0! bg-black/40! backdrop-blur-sm! transition-opacity! duration-300!"></div>

            {/* 🔹 Modal Card */}
            <div className="relative! bg-white! w-105! rounded-xl! shadow-2xl! border! border-gray-200! p-6! 
                            transform! transition-all! duration-300! ease-out!
                            animate-[fadeSlideDown_0.3s_ease-out]">
                
                <h2 className="text-lg! font-semibold! text-gray-800! mb-4! text-center!">
                    Are you sure you want to submit the test?
                </h2>

                {/* Stats */}
                <div className="bg-gray-50! rounded-lg! p-4! mb-5! text-sm!">
                    <div className="flex! justify-between! mb-2!">
                        <span>Total Questions:</span>
                        <span className="font-semibold!">{totalQuestions}</span>
                    </div>

                    <div className="flex! justify-between! mb-2! text-green-600!">
                        <span>Attempted:</span>
                        <span className="font-semibold!">{attemptedCount}</span>
                    </div>

                    <div className="flex! justify-between! text-red-600!">
                        <span>Unattempted:</span>
                        <span className="font-semibold!">{unattempted}</span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex! justify-end! gap-3!">
                    <button
                        onClick={onClose}
                        className="px-4! py-2! rounded-lg! border! border-gray-300! bg-gray-100! hover:bg-gray-200! text-sm! cursor-pointer!"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4! py-2! rounded-lg! bg-purple-600! hover:bg-purple-700! text-white! text-sm! cursor-pointer!"
                    >
                        Confirm Submit
                    </button>
                </div>
            </div>
        </div>
    );
}
