import { useState } from "react";

// Reusable icon button that opens a small box. Clicking anywhere closes it.
export default function Dropdown({ label, icon, buttonStyle, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`flex cursor-pointer items-center justify-center rounded-md hover:text-navy ${buttonStyle}`}
      >
        {icon}
      </button>

      {isOpen && (
        <div onClick={() => setIsOpen(false)}>
          {/* Invisible full-screen layer that catches outside clicks */}
          <div className="fixed inset-0 z-10" />
          <div className="absolute right-0 z-20 mt-1 rounded-md border border-slate-200 bg-white p-1 text-xs whitespace-nowrap shadow-lg">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
