import React, { useEffect } from "react";

export default function TabWarningModal({ isOpen, count, onClose }) {

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                onClose();
            }, 4000);

            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="absolute! inset-0! flex! justify-center! items-start! pt-10! z-50!">
            <div className="bg-red-100! border! border-red-400! text-red-700! p-6! rounded-lg! shadow-lg! w-96! text-center!">
                <h2 className="font-bold! mb-3! text-lg!">
                    ⚠ Tab Switch Warning!
                </h2>

                <p className="text-sm! mb-2!">
                    You switched tabs <strong>{count}</strong> time{count > 1 ? "s" : ""}!
                </p>

                <p className="text-xs!">
                    After <strong>3 switches</strong>, the test will be submitted automatically!
                </p>
            </div>
        </div>
    );
}
