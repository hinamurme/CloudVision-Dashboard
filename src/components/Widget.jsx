import { useDispatch } from "react-redux";
import { X } from "lucide-react";
import { removeWidget } from "@/redux/widgetSlice";
import WidgetContent from "./WidgetContent";

export default function Widget({ widget }) {
  const dispatch = useDispatch();

  function handleRemove() {
    dispatch(
      removeWidget({ categoryId: widget.categoryId, widgetId: widget.id })
    );
  }

  return (
    <article className="flex min-h-48 flex-col rounded-xl bg-white px-3 py-2.5 shadow-xs">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 pt-0.5 text-xs font-semibold wrap-break-word">
          {widget.name}
        </h3>
        <button
          type="button"
          onClick={handleRemove}
          aria-label={`Remove ${widget.name}`}
          className="-mr-1 shrink-0 cursor-pointer rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          <X size={14} />
        </button>
      </div>
      <WidgetContent widget={widget} />
    </article>
  );
}
