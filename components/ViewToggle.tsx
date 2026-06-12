export type View = "month" | "week";

type ViewToggleProps = {
  view: View;
  onChange: (view: View) => void;
};

const ON = "py-2 font-medium text-white bg-brand-600 focus:outline-none";
const OFF =
  "py-2 font-normal text-gray-600 bg-white hover:bg-gray-50 focus:outline-none";

export default function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div
      className="mt-5 grid grid-cols-2 border border-gray-200 rounded-sm overflow-hidden text-sm"
      role="tablist"
    >
      <button
        role="tab"
        aria-selected={view === "month"}
        onClick={() => onChange("month")}
        className={view === "month" ? ON : OFF}
      >
        Mês
      </button>
      <button
        role="tab"
        aria-selected={view === "week"}
        onClick={() => onChange("week")}
        className={view === "week" ? ON : OFF}
      >
        Semana
      </button>
    </div>
  );
}
