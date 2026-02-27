import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ClientIPProvider } from "./context/ClientIPContext";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store.js";
import "./index.css";
import { CurrencyProvider } from "./context/CurrencyContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ClientIPProvider>
      <CurrencyProvider>
        <Router>
          <App />
        </Router>
      </CurrencyProvider>
    </ClientIPProvider>
  </Provider>
);
