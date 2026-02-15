import { FaPaperPlane } from "react-icons/fa";

export default function TestHeader({ timeLeft, onSubmit }) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    let timerStyles = "bg-green-50! border-green-300! text-green-700!";

    if (timeLeft <= 300) {
        // 5 minutes
        timerStyles =
            "bg-red-50! border-red-300! text-red-700! animate-pulse!";
    } else if (timeLeft <= 900) {
        // 15 minutes
        timerStyles =
            "bg-yellow-50! border-yellow-300! text-yellow-700!";
    }

  return (
    <header className="flex! justify-between! items-center! px-6! py-4! bg-white! border-b! border-gray-200! shadow-sm!">
      
      {/* Left - Logo + Name */}
      <div className="flex! items-center! gap-3!">
        <img
          src="/gradient-abstract-logo.png"
          alt="Company Logo"
          className="h-10! w-10! object-contain!"
        />
        <span className="text-lg! text-gray-900!">
          Technovators
        </span>
      </div>

      {/* Center - Heading */}
      <h1 className="text-lg!  text-gray-800!">
        Online Assessment
      </h1>

      {/* Right - Timer + Submit */}
      <div className="flex! items-center! gap-4!">
        
              {/* Timer */}
              <div
                  className={`flex! items-center! gap-2! px-4! py-2! rounded-lg! border! ${timerStyles}`}
              >
                  <span className="text-sm! font-medium!">
                      Time Remaining:
                  </span>
                  <div className="font-mono! text-lg! font-bold! tabular-nums!">
                      {minutes}:{seconds.toString().padStart(2, "0")}
                  </div>
              </div>


              {/* Submit Button */}
              <button
                  onClick={onSubmit}
                  className="flex! items-center! gap-2! bg-purple-600! hover:bg-purple-700! active:bg-purple-800! text-white! px-6! py-2.5! rounded-lg! transition-colors! duration-150! shadow-sm! hover:shadow! focus:outline-none! focus:ring-2! focus:ring-purple-500! focus:ring-offset-2! cursor-pointer!"
              >
                  <FaPaperPlane className="text-sm!" />
                  Submit Test
              </button>


      </div>
    </header>
  );
}
