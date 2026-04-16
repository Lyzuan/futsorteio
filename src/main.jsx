import React from "react";
import ReactDOM from "react-dom/client";

import { ErrorBoundary } from "./frontend/components/ErrorBoundary.jsx";
import App from "./frontend/App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
