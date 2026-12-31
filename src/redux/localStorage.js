const STORAGE_KEY = "cnapp-dashboard-v2";

// Returns the saved categories, or null if nothing valid is saved.
export function getSavedCategories() {
  try {
    const categories = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(categories) ? categories : null;
  } catch {
    return null;
  }
}

export function saveCategories(categories) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  } catch {
    // Storage can be full or blocked. The dashboard still works without it.
  }
}
