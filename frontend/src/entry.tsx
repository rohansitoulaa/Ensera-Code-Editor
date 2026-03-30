import React from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  initializePluginTheme,
  type PluginCtx,
  setupContextMenuRelay,
} from "@ensera/plugin-frontend";
import "../index.css";
import App from "./App";

let reactRoot: Root | null = null;
let cleanup: (() => void) | null = null;

function RootApp({ ctx }: { ctx: PluginCtx }) {
  return <App ctx={ctx} />;
}

function mount(container: HTMLElement, ctx: PluginCtx) {
  cleanup?.();
  cleanup = null;
  initializePluginTheme(ctx.theme);

  container.innerHTML = "";
  const host = document.createElement("div");
  container.appendChild(host);

  reactRoot = createRoot(host);
  reactRoot.render(<RootApp ctx={ctx} />);

  const cleanupCtxMenu = setupContextMenuRelay(ctx);
  cleanup = () => {
    try {
      cleanupCtxMenu();
      reactRoot?.unmount();
    } finally {
      reactRoot = null;
      container.innerHTML = "";
    }
  };

  return cleanup;
}

function unmount() {
  cleanup?.();
  cleanup = null;
}

export { mount, unmount };
