// services/editor.service.ts
import { randomUUID } from "node:crypto";
import { pool } from "../db/pool";
import { nowMs } from "../utils/time";

export type NodeType = "file" | "folder";

export type FlatNode = {
  id: string;
  parent_id: string | null;
  name: string;
  type: NodeType;
  content: string | null;
};

export type TreeNode = {
  id: string;
  name: string;
  type: NodeType;
  content?: string;
  children?: TreeNode[];
};

export class HttpError extends Error {
  status: number;
  code?: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function mapPgErrorToHttp(err: any): HttpError | null {
  if (err?.code === "23505") {
    return new HttpError(
      400,
      "Duplicate name in the same folder.",
      "DUPLICATE_NAME",
    );
  }
  if (err?.code === "23503") {
    return new HttpError(400, "Invalid parent reference.", "INVALID_PARENT");
  }
  if (err?.code === "23514") {
    return new HttpError(400, "Invalid node update.", "CHECK_VIOLATION");
  }
  return null;
}

/**
 * Build nested tree in O(n)
 */
function buildTree(flat: FlatNode[]): TreeNode[] {
  const byId = new Map<string, TreeNode>();
  const childrenByParent = new Map<string | null, string[]>();

  for (const n of flat) {
    const node: TreeNode = { id: n.id, name: n.name, type: n.type };
    if (n.type === "file") node.content = n.content ?? "";
    if (n.type === "folder") node.children = [];
    byId.set(n.id, node);

    const key = n.parent_id ?? null;
    const list = childrenByParent.get(key);
    if (list) list.push(n.id);
    else childrenByParent.set(key, [n.id]);
  }

  for (const [parentId, childIds] of childrenByParent.entries()) {
    if (parentId === null) continue;
    const parent = byId.get(parentId);
    if (!parent || parent.type !== "folder") continue;
    parent.children = childIds.map((cid) => byId.get(cid)!).filter(Boolean);
  }

  const rootIds = childrenByParent.get(null) || [];
  return rootIds.map((id) => byId.get(id)!).filter(Boolean);
}

/**
 * Ensure a single root folder exists per instance
 */
export async function ensureRoot(instanceId: string): Promise<string> {
  const ts = nowMs();
  const rootId = randomUUID();

  const result = await pool.query(
    `
    WITH existing AS (
      SELECT id
      FROM file_nodes
      WHERE instance_id = $1
        AND parent_id IS NULL
      LIMIT 1
    ),
    inserted AS (
      INSERT INTO file_nodes (id, instance_id, parent_id, name, type, content, created_at, updated_at)
      SELECT $2, $1, NULL, 'My Project', 'folder', NULL, $3, $3
      WHERE NOT EXISTS (SELECT 1 FROM existing)
      RETURNING id
    )
    SELECT id FROM inserted
    UNION ALL
    SELECT id FROM existing
    LIMIT 1;
    `,
    [instanceId, rootId, ts],
  );
  const rows = result.rows as Array<{ id: string }>;

  if (!rows[0]?.id) {
    throw new HttpError(500, "Failed to ensure root.");
  }

  return rows[0].id;
}

export async function getTree(instanceId: string): Promise<TreeNode[]> {
  await pool.query("BEGIN");
  try {
    await ensureRoot(instanceId);

    const result = await pool.query(
      `
      SELECT id, parent_id, name, type, content
      FROM file_nodes
      WHERE instance_id = $1
      ORDER BY parent_id NULLS FIRST, name;
      `,
      [instanceId],
    );
    const rows = result.rows as FlatNode[];

    await pool.query("COMMIT");
    return buildTree(rows);
  } catch (err) {
    await pool.query("ROLLBACK");
    throw err;
  }
}

export async function createNode(
  instanceId: string,
  parentId: string,
  name: string,
  type: NodeType,
) {
  const trimmed = name.trim();
  if (!trimmed) throw new HttpError(400, "Name is required.", "NAME_REQUIRED");

  const ts = nowMs();
  const nodeId = randomUUID();

  await pool.query("BEGIN");
  try {
    const parentRes = await pool.query(
      `
      SELECT type
      FROM file_nodes
      WHERE instance_id = $1 AND id = $2
      LIMIT 1;
      `,
      [instanceId, parentId],
    );

    if (parentRes.rowCount === 0) {
      throw new HttpError(404, "Parent not found.", "PARENT_NOT_FOUND");
    }
    if ((parentRes.rows as Array<{ type: NodeType }>)[0].type !== "folder") {
      throw new HttpError(400, "Cannot create under a file.", "PARENT_IS_FILE");
    }

    const insertRes = await pool.query(
      `
      INSERT INTO file_nodes
      (id, instance_id, parent_id, name, type, content, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $7)
      RETURNING id;
      `,
      [nodeId, instanceId, parentId, trimmed, type, type === "file" ? "" : null, ts],
    );

    await pool.query("COMMIT");

    return {
      id: (insertRes.rows as Array<{ id: string }>)[0].id,
      parentId,
      name: trimmed,
      type,
    };
  } catch (err: any) {
    await pool.query("ROLLBACK");
    const mapped = mapPgErrorToHttp(err);
    if (mapped) throw mapped;
    throw err;
  }
}

export async function renameNode(instanceId: string, id: string, name: string) {
  const trimmed = name.trim();
  if (!trimmed) throw new HttpError(400, "Name is required.", "NAME_REQUIRED");

  const ts = nowMs();

  try {
    const res = await pool.query(
      `
      UPDATE file_nodes
      SET name = $3, updated_at = $4
      WHERE instance_id = $1 AND id = $2
      RETURNING id;
      `,
      [instanceId, id, trimmed, ts],
    );

    if (res.rowCount === 0) {
      throw new HttpError(404, "Node not found.", "NOT_FOUND");
    }
  } catch (err: any) {
    const mapped = mapPgErrorToHttp(err);
    if (mapped) throw mapped;
    throw err;
  }
}

export async function updateFileContent(
  instanceId: string,
  id: string,
  content: string,
) {
  const ts = nowMs();

  await pool.query("BEGIN");
  try {
    const nodeRes = await pool.query(
      `
      SELECT type
      FROM file_nodes
      WHERE instance_id = $1 AND id = $2
      LIMIT 1;
      `,
      [instanceId, id],
    );

    if (nodeRes.rowCount === 0) {
      throw new HttpError(404, "Node not found.", "NOT_FOUND");
    }
    if ((nodeRes.rows as Array<{ type: NodeType }>)[0].type !== "file") {
      throw new HttpError(
        400,
        "Cannot update content of a folder.",
        "NOT_A_FILE",
      );
    }

    await pool.query(
      `
      UPDATE file_nodes
      SET content = $3, updated_at = $4
      WHERE instance_id = $1 AND id = $2;
      `,
      [instanceId, id, content ?? "", ts],
    );

    await pool.query("COMMIT");
  } catch (err) {
    await pool.query("ROLLBACK");
    throw err;
  }
}

export async function deleteNode(instanceId: string, id: string) {
  await pool.query("BEGIN");
  try {
    const rootRes = await pool.query(
      `
      SELECT id
      FROM file_nodes
      WHERE instance_id = $1 AND parent_id IS NULL
      LIMIT 1;
      `,
      [instanceId],
    );

    if ((rootRes.rows as Array<{ id: string }>)[0]?.id === id) {
      throw new HttpError(400, "Cannot delete root.", "CANNOT_DELETE_ROOT");
    }

    const delRes = await pool.query(
      `
      DELETE FROM file_nodes
      WHERE instance_id = $1 AND id = $2
      RETURNING id;
      `,
      [instanceId, id],
    );

    if (delRes.rowCount === 0) {
      throw new HttpError(404, "Node not found.", "NOT_FOUND");
    }

    await pool.query("COMMIT");
    return { ok: true };
  } catch (err) {
    await pool.query("ROLLBACK");
    throw err;
  }
}
