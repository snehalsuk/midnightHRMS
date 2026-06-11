import React from "react";
import ReactDOM from "react-dom/client";
import { FrappeProvider } from "frappe-react-sdk";
import { ModuleProvider } from "./src/context/ModuleProvider";
import { ThemeProvider } from "./src/context/ThemeContext";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const getSiteUrl = () => {
  // In development, we use the proxy (empty string or /)
  // In production, we use the actual URL
  if (import.meta.env.DEV) {
    return "";
  }
  return "https://midnightsun.in";
};

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <FrappeProvider
      url={getSiteUrl()}
      socketPort={import.meta.env.DEV ? 3000 : undefined}
    >
      <ModuleProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </ModuleProvider>
    </FrappeProvider>
  </React.StrictMode>,
);
