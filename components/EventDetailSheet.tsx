"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import type { CalendarEvent } from "@/lib/events";
import { detailDateLabel } from "@/lib/dates";

type EventDetailSheetProps = {
  event: CalendarEvent | null;
  deleting: boolean;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
};

export default function EventDetailSheet({
  event,
  deleting,
  onClose,
  onEdit,
  onDelete,
}: EventDetailSheetProps) {
  const open = event !== null;
  // Keep the last event visible during the close animation.
  const [shown, setShown] = useState<CalendarEvent | null>(event);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (event) setShown(event);
  }, [event]);

  // Reset the delete confirmation whenever the sheet opens/closes.
  useEffect(() => {
    if (!open) setConfirming(false);
  }, [open]);

  const hasDescription = !!shown?.description;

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
        <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400">
          {shown ? detailDateLabel(shown.date) : ""}
        </p>
        <h3 className="text-xl font-medium text-gray-900 mt-1">
          {shown?.title}
        </h3>
        <p
          className={
            "text-base font-normal leading-[1.7] mt-4 " +
            (hasDescription ? "text-gray-600" : "text-gray-400")
          }
        >
          {hasDescription ? shown?.description : "Sem descrição."}
        </p>

        {confirming ? (
          // Approved UX addition: confirmation step before deleting.
          <div className="mt-8">
            <p className="text-sm text-gray-600 leading-[1.6] text-center">
              Excluir este evento?
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <button
                onClick={() => setConfirming(false)}
                className="py-3 border border-gray-200 text-gray-900 text-base font-normal rounded-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancelar
              </button>
              <button
                onClick={() => shown && onDelete(shown.id)}
                disabled={deleting}
                className="py-3 bg-gray-900 text-white text-base font-medium rounded-sm hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Excluir
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => shown && onEdit(shown)}
                className="py-3 bg-brand-600 text-white text-base font-medium rounded-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400 flex items-center justify-center gap-2"
              >
                <Pencil className="w-4 h-4" />
                Editar
              </button>
              <button
                onClick={onClose}
                className="py-3 border border-gray-200 text-gray-900 text-base font-normal rounded-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Fechar
              </button>
            </div>
            <button
              onClick={() => setConfirming(true)}
              className="py-3 border border-gray-200 text-gray-900 text-base font-normal rounded-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Excluir
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
