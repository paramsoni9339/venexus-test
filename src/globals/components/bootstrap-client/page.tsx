"use client";

import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // CSS can be imported directly

export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js" as unknown as string)
      .then(() => {
        console.log("Bootstrap JS loaded");
      })
      .catch((err) => console.error("Bootstrap JS failed to load", err));
  }, []);

  return null;
}
