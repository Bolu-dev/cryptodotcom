"use client";

import { Toaster } from "react-hot-toast";

function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#1a0a2e",
          color: "#fff",
          border: "1px solid #7c3aed",
        },
        success: {
          iconTheme: {
            primary: "#a855f7",
            secondary: "#fff",
          },
        },
      }}
    />
  );
}

export default ToasterProvider;
