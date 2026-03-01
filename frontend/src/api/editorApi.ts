// frontend/api/editorApi.ts
import { createPluginFetch } from "@ensera/plugin-frontend";

export type PluginCtx = any;

export type NodeType = "file" | "folder";

export type FileNode = {
  id: string;
  name: string;
  type: NodeType;
  content?: string;
  children?: FileNode[];
};

function unwrapResponse<T>(value: unknown): T {
  if (value && typeof value === "object" && "data" in value) {
    return (value as { data: T }).data;
  }
  return value as T;
}

export function createEditorApi(ctx: PluginCtx) {
  const fetcher = createPluginFetch(ctx);

  return {
    async getTree(): Promise<{ tree: FileNode[] }> {
      const raw = await fetcher("/tree");
      const payload = unwrapResponse<{ tree: FileNode[] } | FileNode[]>(raw);

      if (Array.isArray(payload)) {
        return { tree: payload };
      }
      if (payload && Array.isArray(payload.tree)) {
        return payload;
      }

      throw new Error("Invalid tree response from backend");
    },

    async createNode(parentId: string, name: string, type: NodeType) {
      const raw = await fetcher("/nodes", {
        method: "POST",
        json: { parentId, name, type },
      });
      return unwrapResponse(raw);
    },

    async renameNode(id: string, name: string) {
      const raw = await fetcher(`/nodes/${id}`, {
        method: "PUT",
        json: { name },
      });
      return unwrapResponse(raw);
    },

    async updateFileContent(id: string, content: string) {
      const raw = await fetcher(`/files/${id}/content`, {
        method: "PUT",
        json: { content },
      });
      return unwrapResponse(raw);
    },

    async deleteNode(id: string) {
      const raw = await fetcher(`/nodes/${id}`, {
        method: "DELETE",
      });
      return unwrapResponse(raw);
    },
  };
}
