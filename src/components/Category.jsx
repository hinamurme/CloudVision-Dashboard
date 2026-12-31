import { Plus } from "lucide-react";
import Widget from "./Widget";

// Shows one category: its title, its widgets and an "Add Widget" card.
export default function Category({ category, isSearching, onAddWidget }) {
  return (
    <section className="mt-4">
      <h2 className="mb-2 text-[13px] font-semibold">{category.name}</h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {category.widgets.map((widget) => (
          <Widget key={widget.id} widget={widget} />
        ))}

        {/* While searching we only show the matching widgets */}
        {!isSearching && (
          <div className="flex min-h-48 items-center justify-center rounded-xl bg-neutral-50 shadow-xs">
            <button
              type="button"
              onClick={() => onAddWidget(category.id)}
              aria-label={`Add widget to ${category.name}`}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-500 hover:border-navy hover:text-navy"
            >
              <Plus size={14} />
              Add Widget
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
