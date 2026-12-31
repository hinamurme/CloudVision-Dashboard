import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";
import { Plus } from "lucide-react";
import { addWidget, updateSelectedWidgets } from "@/redux/widgetSlice";
import Modal from "./Modal";
import NewWidgetForm from "./NewWidgetForm";

export default function AddWidgetModal({ defaultCategoryId, onClose }) {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.dashboard.categories);

  const [activeCategoryId, setActiveCategoryId] = useState(defaultCategoryId);

  // Ids of the checked widgets. Redux is updated only after Confirm.
  const [selectedIds, setSelectedIds] = useState(
    categories
      .flatMap((category) => category.widgets)
      .filter((widget) => widget.isVisible)
      .map((widget) => widget.id)
  );

  // Values for creating a new widget
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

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

    // trim() removes extra spaces, so "   " is not a valid name
    if (showForm && (!name.trim() || !text.trim())) {
      setError("Please enter both widget name and widget text.");
      return;
    }

    dispatch(updateSelectedWidgets(selectedIds));

    if (showForm) {
      dispatch(
        addWidget({
          id: nanoid(), // creates a unique id
          name: name.trim(),
          text: text.trim(),
          categoryId: activeCategoryId,
          isVisible: true,
        })
      );
    }
    onClose();
  }

  return (
    <Modal title="Add Widget" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <p className="px-3 pt-3 text-xs">
          Personalise your dashboard by adding the following widget
        </p>

        <div className="mx-1 flex self-start border-b border-slate-200">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={category.id === activeCategoryId}
              onClick={() => setActiveCategoryId(category.id)}
              className={`-mb-px cursor-pointer border-b-2 px-4 py-2.5 text-xs font-medium ${
                category.id === activeCategoryId
                  ? "border-navy text-navy-dark"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              {category.tabName}
            </button>
          ))}
        </div>

        <div className="space-y-2 overflow-y-auto px-5 py-3">
          {activeCategory.widgets.map((widget) => (
            <label
              key={widget.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-sm border border-slate-200 px-2.5 py-2 text-xs hover:bg-slate-50"
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(widget.id)}
                onChange={() => handleToggle(widget.id)}
                className="size-3.5 shrink-0 accent-navy-dark"
              />
              <span className="min-w-0 wrap-break-word">{widget.name}</span>
            </label>
          ))}

          {showForm ? (
            <NewWidgetForm
              categoryName={activeCategory.name}
              name={name}
              text={text}
              onNameChange={setName}
              onTextChange={setText}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="flex cursor-pointer items-center gap-2 py-2 text-xs font-medium text-navy hover:underline"
            >
              <Plus size={14} />
              Create new widget
            </button>
          )}

          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}
        </div>

        <div className="mt-auto flex justify-end gap-2 p-3">
          <button
            type="button"
            onClick={onClose}
            className="w-24 cursor-pointer rounded-md border border-navy-dark py-2 text-xs font-medium text-navy-dark hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-24 cursor-pointer rounded-md bg-navy-dark py-2 text-xs font-medium text-white hover:bg-navy"
          >
            Confirm
          </button>
        </div>
      </form>
    </Modal>
  );
}
