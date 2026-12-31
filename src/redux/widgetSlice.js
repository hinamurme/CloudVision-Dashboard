import { createSlice } from "@reduxjs/toolkit";
import dashboardData from "@/data/dashboardData.json";

const initialState = {
  categories: dashboardData.categories,
  isLoaded: false, // becomes true after we have checked LocalStorage
};

const widgetSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    // payload: saved categories, or null when nothing is saved yet
    loadDashboard(state, action) {
      if (action.payload) {
        state.categories = action.payload;
      }
      state.isLoaded = true;
    },

    // Go back to the default widgets from the JSON file
    resetDashboard(state) {
      state.categories = dashboardData.categories;
    },

    // payload: the complete new widget
    addWidget(state, action) {
      const newWidget = action.payload;
      const category = state.categories.find(
        (category) => category.id === newWidget.categoryId
      );
      category.widgets.push(newWidget);
    },

    // payload: { categoryId, widgetId }
    // We only hide the widget, so it can be selected again in the Add Widget panel.
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const category = state.categories.find(
        (category) => category.id === categoryId
      );
      const widget = category.widgets.find((widget) => widget.id === widgetId);
      widget.isVisible = false;
    },

    // payload: array with the ids of all selected (checked) widgets
    updateSelectedWidgets(state, action) {
      const selectedIds = action.payload;
      state.categories.forEach((category) => {
        category.widgets.forEach((widget) => {
          widget.isVisible = selectedIds.includes(widget.id);
        });
      });
    },
  },
});

export const {
  loadDashboard,
  resetDashboard,
  addWidget,
  removeWidget,
  updateSelectedWidgets,
} = widgetSlice.actions;

export default widgetSlice.reducer;
