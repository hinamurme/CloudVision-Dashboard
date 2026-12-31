import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSelectedWidgets } from "@/redux/widgetSlice";
import Modal from "./Modal";
import ModalButtons from "./ModalButtons";

export default function ManageWidgetsModal({ onClose }) {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.dashboard.categories);

  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);

  // Ids of the checked widgets. Redux is updated only after Confirm.
  const [selectedIds, setSelectedIds] = useState(
    categories
      .flatMap((category) => category.widgets)
      .filter((widget) => widget.isVisible)
      .map((widget) => widget.id)
  );

  const activeCategory = categories.find(
    (category) => category.id === activeCategoryId
  );

  function handleToggle(widgetId) {
    if (selectedIds.includes(widgetId)) {
      setSelectedIds(selectedIds.filter((id) => id !== widgetId));
    } else {
      setSelectedIds([...selectedIds, widgetId]);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(updateSelectedWidgets(selectedIds));
    onClose();
  }

  return (
    <Modal title="Manage Widgets" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <p className="px-5 pt-4 text-sm text-slate-600">
          Select the widgets you want to see on your dashboard.
        </p>

        <div className="mx-5 mt-2 flex border-b border-slate-200">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={category.id === activeCategoryId}
              onClick={() => setActiveCategoryId(category.id)}
              className={`cursor-pointer border-b-2 px-4 py-2 text-sm font-medium ${
                category.id === activeCategoryId
                  ? "border-navy text-navy"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              {category.tabName}
            </button>
          ))}
        </div>

        <div className="space-y-2 overflow-y-auto p-5">
          {activeCategory.widgets.map((widget) => (
            <label
              key={widget.id}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 px-3 py-2.5 text-sm hover:bg-slate-50"
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(widget.id)}
                onChange={() => handleToggle(widget.id)}
                className="size-4 shrink-0 accent-navy"
              />
              <span className="min-w-0 wrap-break-word">{widget.name}</span>
            </label>
          ))}
        </div>

        <ModalButtons submitText="Confirm" onCancel={onClose} />
      </form>
    </Modal>
  );
}
