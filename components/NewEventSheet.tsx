"use client";

import { useEffect, useState } from "react";
import type { NewEvent } from "@/lib/events";

export type EventFormMode = "create" | "edit";

type NewEventSheetProps = {
  open: boolean;
  mode: EventFormMode;
  date: string; // pre-fill date (selected day, or the edited event's date)
  initialTitle?: string;
  initialDescription?: string;
  saving: boolean;
  onClose: () => void;
  onSave: (event: NewEvent) => void;
};

const INPUT =
  "w-full border border-gray-200 rounded-sm px-3 py-2.5 text-base text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-300";
const LABEL =
  "text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400 block mb-2";

export default function NewEventSheet({
  open,
  mode,
  date,
  initialTitle,
  initialDescription,
  saving,
  onClose,
  onSave,
}: NewEventSheetProps) {
  const [dateValue, setDateValue] = useState(date);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);

  // Reset the form each time the sheet opens, pre-filling from the props
  // (selected date for "create", the existing event's values for "edit").
  useEffect(() => {
    if (open) {
      setDateValue(date);
      setTitle(initialTitle ?? "");
      setDescription(initialDescription ?? "");
      setError(false);
    }
  }, [open, date, initialTitle, initialDescription, mode]);

  function handleSave() {
    const trimmedTitle = title.trim();
    if (!dateValue || !trimmedTitle) {
      // Approved UX addition: inline validation on empty title.
      setError(true);
      return;
    }
    onSave({
      date: dateValue,
      title: trimmedTitle,
      description: description.trim(),
    });
  }

  return (
    <div
      className={
        "sheet fixed bottom-0 left-1/2 w-full max-w-md bg-white rounded-t-lg border-t border-gray-200 shadow-md z-10" +
        (open ? " open" : "")
      }
      aria-hidden={!open}
    >
      <div className="p-6">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
        <h3 className="text-xl font-medium text-gray-900">
          {mode === "edit" ? "Editar evento" : "Novo evento"}
        </h3>

        <div className="mt-6 flex flex-col gap-5">
          <div>
            <label htmlFor="f-date" className={LABEL}>
              Data
            </label>
            <input
              id="f-date"
              type="date"
              value={dateValue}
              onChange={(e) => setDateValue(e.target.value)}
              className={INPUT}
            />
          </div>
          <div>
            <label htmlFor="f-title" className={LABEL}>
              Título
            </label>
            <input
              id="f-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Ex.: Reunião com a equipe"
              className={INPUT}
            />
            {error ? (
              <p className="text-sm text-gray-500 mt-2">Informe um título.</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="f-desc" className={LABEL}>
              Descrição
            </label>
            <textarea
              id="f-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes opcionais"
              className={INPUT + " resize-none"}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={onClose}
              className="py-3 border border-gray-200 text-gray-900 text-base font-normal rounded-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="py-3 bg-brand-600 text-white text-base font-medium rounded-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400 disabled:opacity-60"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
