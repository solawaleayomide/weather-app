import { Check } from "lucide-react";

function UnitCard({ label, options, onChange, value }) {
  return (
    <div className="px-3 py-2 text-sm border-b border-neutral-700 flex flex-col gap-3">
      <p className="text-neutral-400 text-[13px]">{label}</p>

      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <div
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex items-center justify-between ${
              value === opt.value ? "bg-neutral-600 py-1 px-2 rounded-lg" : ""
            }`}
          >
            <button>{opt.label}</button>

            <div>{value === opt.value && <Check className="w-4 h-4" />}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UnitCard;
