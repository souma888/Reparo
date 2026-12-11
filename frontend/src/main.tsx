import { MotionConfig } from "motion/react";
import "@fontsource-variable/dm-sans";
import "@fontsource/libre-caslon-display/latin-400.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./landing.css";
import "./workspace.css";
import "./guide.css";
import "./camera.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    >
      <App />
    </MotionConfig>
  </React.StrictMode>,
);
