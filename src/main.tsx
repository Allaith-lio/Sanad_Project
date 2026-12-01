
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ToastProvider } from "./context/ToastContext";
import { ConnectionStatusProvider } from "./context/ConnectionStatusContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Toast from "./components/ui/Toast";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ConnectionStatusProvider>
          <LanguageProvider>
            <ThemeProvider>
              <AuthProvider>
                <ToastProvider>
                  <App />
                  <Toast />
                </ToastProvider>
              </AuthProvider>
            </ThemeProvider>
          </LanguageProvider>
        </ConnectionStatusProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
