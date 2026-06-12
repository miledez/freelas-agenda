import { ChevronLeft, ChevronRight } from "lucide-react";

type HeaderProps = {
  periodLabel: string;
  onPrev: () => void;
  onNext: () => void;
};

export default function Header({ periodLabel, onPrev, onNext }: HeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-brand-600">
          Agenda
        </p>
        <h1 className="text-3xl font-normal tracking-tight text-gray-900 mt-1">
          {periodLabel}
        </h1>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={onPrev}
          className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-100 text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={onNext}
          className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-100 text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-label="Próximo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
