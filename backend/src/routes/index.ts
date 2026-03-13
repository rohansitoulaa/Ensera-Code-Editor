import type { Express } from "express";
import { registerEditorRoutes } from "./editor.routes.js";
import { registerHealthRoutes } from "./health.js";

export function registerRoutes(app: Express) {
  registerHealthRoutes(app);
  registerEditorRoutes(app);
}
