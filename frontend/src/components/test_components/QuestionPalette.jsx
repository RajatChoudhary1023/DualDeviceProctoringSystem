export default function QuestionPalette({
  questions,
  currentIndex,
  setCurrentIndex,
  getStatus,
}) {
  const getColor = (status, isActive) => {
    if (isActive) {
      return "bg-blue-600! text-white! ring-2! ring-blue-400! ring-offset-2!";
    }
    
    switch (status) {
      case "answered":
        return "bg-green-500! text-white! hover:bg-green-600!";
      case "visited":
        return "bg-red-500! text-white! hover:bg-red-600!";
      case "marked":
        return "bg-yellow-500! text-white! hover:bg-yellow-600!";
      default:
        return "bg-gray-200! text-gray-700! hover:bg-gray-300!";
    }
  };

  return (
    <aside className="w-64! p-6! bg-white! border-l! border-gray-200! overflow-y-auto!">
      <h3 className="text-sm! font-semibold! text-gray-700! uppercase! tracking-wide! mb-4!">
        Question Palette
      </h3>
      
      <div className="grid! grid-cols-5! gap-10!">
        {questions.map((q, index) => {
          const status = getStatus(q.id);
          const isActive = currentIndex === index;

          return (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(index)}
              className={`h-10! w-10! rounded-lg! font-medium! text-sm! transition-all! duration-150! focus:outline-none! focus:ring-2! focus:ring-blue-500! focus:ring-offset-1! cursor-pointer! ${getColor(status, isActive)}`}
              aria-label={`Question ${q.id}${isActive ? ' (current)' : ''}`}
              aria-current={isActive ? 'true' : 'false'}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6! pt-6! border-t! border-gray-200! space-y-2!">
        <div className="flex! items-center! gap-2! text-xs!">
          <div className="h-4! w-4! rounded! bg-green-500!"></div>
          <span className="text-gray-600!">Answered</span>
        </div>
        <div className="flex! items-center! gap-2! text-xs!">
          <div className="h-4! w-4! rounded! bg-red-500!"></div>
          <span className="text-gray-600!">Visited</span>
        </div>
        <div className="flex! items-center! gap-2! text-xs!">
          <div className="h-4! w-4! rounded! bg-yellow-500!"></div>
          <span className="text-gray-600!">Marked for review</span>
        </div>
        <div className="flex! items-center! gap-2! text-xs!">
          <div className="h-4! w-4! rounded! bg-gray-200!"></div>
          <span className="text-gray-600!">Not Visited</span>
        </div>
      </div>
    </aside>
  );
}
