"use client";
import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

/** Native modal dialog: focus trap, Escape and focus return come from the browser. */
export default function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onMouseDown={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      {open && (
        <div className="dialog-body">
          <header>
            <h2 id={titleId}>{title}</h2>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close"
              onClick={() => ref.current.close()}
            >
              <X aria-hidden="true" />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  );
}
