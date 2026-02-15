import { useState, useEffect } from 'react';

export default function TestTerminated() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen! bg-linear-to-br! from-red-50! via-white! to-rose-100! flex! items-center! justify-center! p-4!">
      <div 
        className={`max-w-md! w-full! transition-all! duration-700! ease-out! ${
          mounted ? 'opacity-100! translate-y-0!' : 'opacity-0! translate-y-8!'
        }`}
      >
        <div className="bg-white! rounded-2xl! shadow-xl! p-8! space-y-6! border! border-red-200!">
          
          {/* Warning Icon */}
          <div className="flex! justify-center!">
            <div 
              className={`relative! transition-all! duration-500! delay-200! ${
                mounted ? 'scale-100! rotate-0!' : 'scale-0! rotate-180!'
              }`}
            >
              <div className="w-20! h-20! bg-red-100! rounded-full! flex! items-center! justify-center!">
                <svg 
                  className="w-12! h-12! text-red-600!"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2.5} 
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>

              {/* Pulse ring */}
              <div 
                className={`absolute! inset-0! bg-red-200! rounded-full! transition-all! duration-1000! delay-500! ${
                  mounted ? 'scale-150! opacity-0!' : 'scale-100! opacity-50!'
                }`}
              />
            </div>
          </div>

          {/* Termination Message */}
          <div 
            className={`text-center! space-y-2! transition-all! duration-500! delay-300! ${
              mounted ? 'opacity-100! translate-y-0!' : 'opacity-0! translate-y-4!'
            }`}
          >
            <h1 className="text-3xl! font-bold! text-red-600!">
              Test Terminated
            </h1>
            <p className="text-gray-700! font-medium!">
              Suspicious activity has been detected.
            </p>
            <p className="text-gray-600! text-sm!">
              Your test session has been automatically ended due to a violation of exam rules.
            </p>
          </div>

          {/* Details */}
          <div 
            className={`bg-red-50! rounded-xl! p-4! space-y-2! transition-all! duration-500! delay-400! ${
              mounted ? 'opacity-100! translate-y-0!' : 'opacity-0! translate-y-4!'
            }`}
          >
            <div className="flex! items-center! justify-between! text-sm!">
              <span className="text-gray-600!">Status</span>
              <span className="inline-flex! items-center! gap-1.5! font-semibold! text-red-700!">
                <span className="w-2! h-2! bg-red-500! rounded-full! animate-pulse!" />
                Terminated
              </span>
            </div>
            <div className="flex! items-center! justify-between! text-sm!">
              <span className="text-gray-600!">Time</span>
              <span className="font-medium! text-gray-900!">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button
            className="w-full! bg-red-600! hover:bg-red-700! text-white! font-medium! py-3! px-6! rounded-lg! transition-all! duration-200! hover:shadow-lg! hover:scale-[1.02]! active:scale-[0.98]! cursor-pointer!"
            onClick={() => window.location.href = '/'}
          >
            Return to Home
          </button>

        </div>
      </div>
    </div>
  );
}
