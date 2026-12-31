"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";

// Makes the Redux store available to every component.
export default function StoreProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
