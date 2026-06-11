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

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <FrappeProvider
      url=""
      socketPort={import.meta.env.DEV ? "3000" : undefined}
      enableSocket={import.meta.env.DEV}
    >
      <ModuleProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </ModuleProvider>
    </FrappeProvider>
  </React.StrictMode>,
);
