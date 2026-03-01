// routes/editor.routes.ts
import type { Express } from "express";
import { withInstanceOnly, PluginError } from "@ensera/plugin-backend";
import * as editor from "../services/editor.service";

function rethrowEditorError(err: unknown): never {
  if (err instanceof editor.HttpError) {
    throw new PluginError({
      status: err.status,
      code: err.code ?? "EDITOR_ERROR",
      message: err.message,
    });
  }
  throw err;
}

export function registerEditorRoutes(app: Express) {
  app.get(
    "/api/tree",
    withInstanceOnly(async (instanceId, _req, res) => {
      try {
        const tree = await editor.getTree(instanceId);
        res.json({ tree });
      } catch (err) {
        rethrowEditorError(err);
      }
    }),
  );

  app.post(
    "/api/nodes",
    withInstanceOnly(async (instanceId, req, res) => {
      try {
        const { parentId, name, type } = req.body;
        const node = await editor.createNode(instanceId, parentId, name, type);
        res.status(201).json(node);
      } catch (err) {
        rethrowEditorError(err);
      }
    }),
  );

  app.put(
    "/api/nodes/:id",
    withInstanceOnly(async (instanceId, req, res) => {
      try {
        await editor.renameNode(instanceId, req.params.id, req.body.name);
        res.json({ ok: true });
      } catch (err) {
        rethrowEditorError(err);
      }
    }),
  );

  app.put(
    "/api/files/:id/content",
    withInstanceOnly(async (instanceId, req, res) => {
      try {
        await editor.updateFileContent(
          instanceId,
          req.params.id,
          req.body.content,
        );
        res.json({ ok: true });
      } catch (err) {
        rethrowEditorError(err);
      }
    }),
  );

  app.delete(
    "/api/nodes/:id",
    withInstanceOnly(async (instanceId, req, res) => {
      try {
        const result = await editor.deleteNode(instanceId, req.params.id);
        res.json(result);
      } catch (err) {
        rethrowEditorError(err);
      }
    }),
  );
}
