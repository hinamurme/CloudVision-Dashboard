import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";
import { addWidget } from "@/redux/widgetSlice";
import Modal from "./Modal";
import ModalButtons from "./ModalButtons";

const inputStyle =
  "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base outline-none focus:border-navy sm:text-sm";

export default function AddWidgetModal({ defaultCategoryId, onClose }) {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.dashboard.categories);

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [categoryId, setCategoryId] = useState(defaultCategoryId);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // trim() removes extra spaces, so "   " is not a valid name
    if (!name.trim() || !text.trim()) {
      setError("Please enter both widget name and widget text.");
      return;
    }

    dispatch(
      addWidget({
        id: nanoid(), // creates a unique id
        name: name.trim(),
        text: text.trim(),
        categoryId: categoryId,
        isVisible: true,
      })
    );
    onClose();
  }

  return (
    <Modal title="Add Widget" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
        <div className="space-y-4 overflow-y-auto p-5">
          <label className="block text-sm font-medium">
            Widget name
            <input
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={60}
              className={inputStyle}
            />
          </label>

          <label className="block text-sm font-medium">
            Widget text
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={4}
              maxLength={300}
              className={inputStyle}
            />
          </label>

          <label className="block text-sm font-medium">
            Category
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              className={inputStyle}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <ModalButtons submitText="Add Widget" onCancel={onClose} />
      </form>
    </Modal>
  );
}
