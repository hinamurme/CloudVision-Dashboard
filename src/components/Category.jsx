import { Plus } from "lucide-react";
import Widget from "./Widget";

// Shows one category: its title, its widgets and an "Add Widget" card.
export default function Category({ category, isSearching, onAddWidget }) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 text-base font-semibold">{category.name}</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.widgets.map((widget) => (
          <Widget key={widget.id} widget={widget} />
        ))}

        {/* While searching we only show the matching widgets */}
        {!isSearching && (
          <div className="flex min-h-44 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
            <button
              type="button"
              onClick={() => onAddWidget(category.id)}
              aria-label={`Add widget to ${category.name}`}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-slate-600 hover:border-navy hover:text-navy"
            >
              <Plus size={16} />
              Add Widget
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
