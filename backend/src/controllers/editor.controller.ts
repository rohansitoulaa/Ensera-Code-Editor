// controllers/editor.controller.ts
import type { Request, Response, NextFunction } from "express";
import {
  createNode,
  deleteNode,
  getTree,
  renameNode,
  updateFileContent,
  HttpError,
  type NodeType,
} from "../services/editor.service";

type InstanceRequest = Request & {
  pluginAuth?: { instanceId?: string };
};

function getInstanceId(req: InstanceRequest): string {
  const instanceId = req.pluginAuth?.instanceId;
  if (!instanceId) {
    throw new HttpError(
      401,
      "Missing plugin instance scope.",
      "MISSING_INSTANCE",
    );
  }
  return instanceId;
}

export async function handleGetTree(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const instanceId = getInstanceId(req as InstanceRequest);
    const tree = await getTree(instanceId);
    res.json({ tree });
  } catch (err) {
    next(err);
  }
}

export async function handleCreateNode(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const instanceId = getInstanceId(req as InstanceRequest);

    const parentId = String(req.body?.parentId ?? "");
    const name = String(req.body?.name ?? "");
    const type = req.body?.type as NodeType;

    if (!parentId)
      throw new HttpError(400, "parentId is required.", "PARENT_REQUIRED");
    if (type !== "file" && type !== "folder") {
      throw new HttpError(
        400,
        'type must be "file" or "folder".',
        "INVALID_TYPE",
      );
    }

    const created = await createNode(instanceId, parentId, name, type);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function handleRenameNode(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const instanceId = getInstanceId(req as InstanceRequest);
    const id = String(req.params?.id ?? "");
    const name = String(req.body?.name ?? "");
    if (!id) throw new HttpError(400, "id is required.", "ID_REQUIRED");

    await renameNode(instanceId, id, name);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function handleUpdateFileContent(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const instanceId = getInstanceId(req as InstanceRequest);
    const id = String(req.params?.id ?? "");
    if (!id) throw new HttpError(400, "id is required.", "ID_REQUIRED");
    const content = String(req.body?.content ?? "");

    await updateFileContent(instanceId, id, content);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

export async function handleDeleteNode(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const instanceId = getInstanceId(req as InstanceRequest);
    const id = String(req.params?.id ?? "");
    if (!id) throw new HttpError(400, "id is required.", "ID_REQUIRED");

    await deleteNode(instanceId, id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}
