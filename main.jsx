import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AutProvider from "./context/AuthProvider.jsx";
import "./index.css";
import "./layout.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/SDG">
      <AutProvider>
        <App />
      </AutProvider >
    </BrowserRouter>
  </StrictMode>,
);
