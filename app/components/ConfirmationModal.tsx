"use client";

import React, { useEffect } from "react";

type Props = {
  open: boolean;
  message?: string;
  onConfirmAction: () => void;
  onCancelAction: () => void;
};

export default function ConfirmationModal({ open, message = "Are you sure?", onConfirmAction, onCancelAction }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancelAction();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancelAction]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onCancelAction} />

      <div className="z-10 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-sm w-full">
        <h3 className="text-lg font-semibold mb-2">Confirm</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{message}</p>

        <div className="flex justify-end gap-3">
          <button onClick={onCancelAction} className="px-3 py-1 rounded border">
            Cancel
          </button>
          <button onClick={onConfirmAction} className="px-4 py-1 rounded bg-red-600 text-white">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
