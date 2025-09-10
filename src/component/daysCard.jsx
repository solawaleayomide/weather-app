import { ChevronDown } from "lucide-react";

function DaysCard({ setOpen, open, selectedDay, setSelectedDay, days }) {
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 py-1 px-2 rounded-lg shadow-2xl bg-neutral-600 hover:bg-neutral-500"
      >
        {selectedDay}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-lg bg-neutral-700 shadow-lg">
          {days.map((day) => (
            <div
              key={day}
              onClick={() => {
                setSelectedDay(day);
                setOpen(false);
              }}
              className={`px-4 py-2 text-sm cursor-pointer hover:bg-neutral-600 ${
                selectedDay === day ? "bg-neutral-600 font-medium" : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DaysCard;
