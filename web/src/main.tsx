import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
// @ts-ignore
import ErrorBoundary from "./app/components/ErrorBoundary.jsx";
import "./styles/index.css";

// Restore the original premium UI from App.tsx
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);