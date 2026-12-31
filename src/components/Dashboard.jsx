"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadDashboard } from "@/redux/widgetSlice";
import { getSavedCategories, saveCategories } from "@/redux/localStorage";
import Header from "./Header";
import Toolbar from "./Toolbar";
import Category from "./Category";
import AddWidgetModal from "./AddWidgetModal";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { categories, isLoaded } = useSelector((state) => state.dashboard);

  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  // Hide empty categories while searching. "hideWhenEmpty" categories (Ticket)
  // stay hidden until the user selects a widget for them.
  categoriesToShow = categoriesToShow.filter(
    (category) =>
      category.widgets.length > 0 || (!isSearching && !category.hideWhenEmpty)
  );

  function openAddModal(categoryId) {
    setSearchText(""); // so the new widget is not hidden by an old search
    setSelectedCategoryId(categoryId);
    setIsModalOpen(true);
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

      <main className="px-4 py-4 sm:px-7">
        <Toolbar onAddWidget={() => openAddModal(categories[0].id)} />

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

      {isModalOpen && (
        <AddWidgetModal
          defaultCategoryId={selectedCategoryId}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}
