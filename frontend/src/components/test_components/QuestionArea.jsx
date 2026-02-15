import { FaArrowLeft, FaArrowRight,FaClipboardCheck } from "react-icons/fa";

export default function QuestionArea({
  question,
  answer,
  onAnswer,
  onMark,
  onNext,
  onPrev,
}) {
  return (
    <main className="flex-1! p-8! bg-gray-50! overflow-y-auto!">
      <div className="max-w-full">
        {/* Question */}
        <div className="bg-white! rounded-lg! shadow-sm! border! border-gray-200! p-6! mb-6!">
          <h2 className="text-lg! font-semibold! text-gray-900! mb-1!">
            Question {question.id}
          </h2>
          <p className="text-gray-700! leading-relaxed!">
            {question.question}
          </p>
        </div>

        {/* Options */}
        <div className="bg-white! rounded-lg! shadow-sm! border! border-gray-200! p-6! mb-6!">
          <h3 className="text-sm! font-medium! text-gray-700! mb-4!">
            Select your answer:
          </h3>
          <div className="space-y-3!">
            {question.options.map((opt, index) => (
              <label
                key={index}
                className="flex! items-start! p-4! rounded-lg! border-2! border-gray-200! cursor-pointer! transition-all! duration-150! hover:border-purple-300! hover:bg-purple-50! has-checked:border-purple-600! has-checked:bg-purple-50!"
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  checked={answer === index}
                  onChange={() => onAnswer(question.id, index)}
                  className="mt-0.5! h-4! w-4! text-purple-600! focus:ring-2! focus:ring-purple-500! focus:ring-offset-2!"
                />
                <span className="ml-3! text-gray-700! flex-1!">
                  {opt}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex! items-center! gap-3!">
                  {/* Previous Button */}
                  <button
                      onClick={onPrev}
                      className="flex! items-center! gap-2! px-5! py-2.5! border! border-gray-300! rounded-lg! bg-white! text-gray-700! font-medium! hover:bg-gray-50! active:bg-gray-100! transition-colors! duration-150! focus:outline-none! focus:ring-2! focus:ring-gray-400! focus:ring-offset-2! cursor-pointer!"
                  >
                      <FaArrowLeft className="text-sm!" />
                      Previous
                  </button>

                  {/* Next Button */}
                  <button
                      onClick={onNext}
                      className="flex! items-center! gap-2! px-5! py-2.5! rounded-lg! bg-purple-600! text-white! font-medium! hover:bg-purple-700! active:bg-purple-800! transition-colors! duration-150! focus:outline-none! focus:ring-2! focus:ring-purple-500! focus:ring-offset-2! cursor-pointer!"
                  >
                      Next
                      <FaArrowRight className="text-sm!" />
                  </button>


                  {/* Mark for Review */}
                  <button
                      onClick={() => onMark(question.id)}
                      className="ml-auto! flex! items-center! gap-2! px-5! py-2.5! rounded-lg! bg-amber-400! text-amber-900! font-medium! hover:bg-amber-500! active:bg-amber-600! transition-colors! duration-150! focus:outline-none! focus:ring-2! focus:ring-amber-400! focus:ring-offset-2! cursor-pointer!"
                  >
                      <FaClipboardCheck className="w-4! h-4!" />
                      Mark for Review
                  </button>
        </div>
      </div>
    </main>
  );
}
