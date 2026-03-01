import type { Express } from "express";
import { registerExampleRoutes } from "./example.js";
import { registerEditorRoutes } from "./editor.routes.js";

export function registerRoutes(app: Express) {
  registerExampleRoutes(app); // SAFE TO DELETE
  registerEditorRoutes(app);
}
