

"use client";
import { Provider } from "react-redux";
import { store } from "./store/store"; // Check karein path sahi ho

export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}