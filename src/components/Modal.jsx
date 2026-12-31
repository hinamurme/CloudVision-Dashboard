import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Reusable side panel. AddWidgetModal and ManageWidgetsModal both use it.
// The browser's <dialog> element handles the Escape key and keyboard focus.
export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-label={title}
      className="ml-auto h-dvh max-h-none w-full max-w-lg bg-white text-slate-900 backdrop:bg-black/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between bg-navy px-5 py-3 text-white">
          <h2 className="font-medium">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-md p-1.5 hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
