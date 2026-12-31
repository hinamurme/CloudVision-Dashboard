import { useDispatch } from "react-redux";
import { X } from "lucide-react";
import { removeWidget } from "@/redux/widgetSlice";

export default function Widget({ widget }) {
  const dispatch = useDispatch();

  function handleRemove() {
    dispatch(
      removeWidget({ categoryId: widget.categoryId, widgetId: widget.id })
    );
  }

  return (
    <article className="min-h-44 rounded-xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 pt-1 text-sm font-semibold wrap-break-word">
          {widget.name}
        </h3>
        <button
          type="button"
          onClick={handleRemove}
          aria-label={`Remove ${widget.name}`}
          className="shrink-0 cursor-pointer rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
        >
          <X size={16} />
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600 wrap-break-word">
        {widget.text}
      </p>
    </article>
  );
}
