"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ListChecks, Plus } from "lucide-react";
import { loadDashboard } from "@/redux/widgetSlice";
import { getSavedCategories, saveCategories } from "@/redux/localStorage";
import Header from "./Header";
import Category from "./Category";
import AddWidgetModal from "./AddWidgetModal";
import ManageWidgetsModal from "./ManageWidgetsModal";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { categories, isLoaded } = useSelector((state) => state.dashboard);

  const [searchText, setSearchText] = useState("");
  const [openModal, setOpenModal] = useState(null); // null, "add" or "manage"
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  // Load saved data. useEffect runs only in the browser, after hydration,
  // so it is safe to use LocalStorage here.
  useEffect(() => {
    dispatch(loadDashboard(getSavedCategories()));
  }, [dispatch]);

  // Save every change, but only after the saved data has been loaded.
  useEffect(() => {
    if (isLoaded) {
      saveCategories(categories);
    }
  }, [categories, isLoaded]);

  const searchWord = searchText.trim().toLowerCase();
  const isSearching = searchWord !== "";

  // Keep only the widgets that are visible and match the search.
  let categoriesToShow = categories.map((category) => ({
    ...category,
    widgets: category.widgets.filter(
      (widget) =>
        widget.isVisible && widget.name.toLowerCase().includes(searchWord)
    ),
  }));

  // While searching, hide the categories that have no matching widget.
  if (isSearching) {
    categoriesToShow = categoriesToShow.filter(
      (category) => category.widgets.length > 0
    );
  }

  function openAddModal(categoryId) {
    setSearchText(""); // so the new widget is not hidden by an old search
    setSelectedCategoryId(categoryId);
    setOpenModal("add");
  }

  function closeModal() {
    setOpenModal(null);
  }

  // Wait for LocalStorage, so old widgets do not flash on the screen.
  if (!isLoaded) {
    return (
      <p className="p-10 text-center text-slate-600">Loading dashboard...</p>
    );
  }

  return (
    <>
      <Header searchText={searchText} onSearchChange={setSearchText} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-semibold">CNAPP Dashboard</h1>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => openAddModal(categories[0].id)}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm hover:border-navy hover:text-navy"
            >
              Add Widget
              <Plus size={16} />
            </button>
            <button
              type="button"
              onClick={() => setOpenModal("manage")}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-navy bg-white px-3 py-2 text-sm font-medium text-navy hover:bg-navy hover:text-white"
            >
              <ListChecks size={16} />
              Manage Widgets
            </button>
          </div>
        </div>

        {categoriesToShow.map((category) => (
          <Category
            key={category.id}
            category={category}
            isSearching={isSearching}
            onAddWidget={openAddModal}
          />
        ))}

        {categoriesToShow.length === 0 && (
          <p role="status" className="mt-16 text-center text-slate-600">
            No widgets found for &quot;{searchText.trim()}&quot;.
          </p>
        )}
      </main>

      {openModal === "add" && (
        <AddWidgetModal
          defaultCategoryId={selectedCategoryId}
          onClose={closeModal}
        />
      )}
      {openModal === "manage" && <ManageWidgetsModal onClose={closeModal} />}
    </>
  );
}
