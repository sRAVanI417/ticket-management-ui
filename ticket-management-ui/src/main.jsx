// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // your global styles (Tailwind or custom CSS)

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(
  <React.StrictMode>
        <App />
  </React.StrictMode>
);
