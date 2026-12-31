import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "./widgetSlice";

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});
