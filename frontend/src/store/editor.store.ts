import { create } from "zustand";
import {
  createEditorApi,
  type PluginCtx,
  type FileNode,
  type NodeType,
} from "../api/editorApi";

export type { FileNode, NodeType };

type EditorApi = ReturnType<typeof createEditorApi>;
type EditorTheme = "vs-dark" | "vs-light";
type SaveState = "idle" | "saving" | "saved" | "error";

type EditorState = {
  api: EditorApi | null;

  tree: FileNode[];
  selectedFolderId: string | null;
  openTabs: string[];
  activeFileId: string | null;
  theme: EditorTheme;
  fontSize: number;
  saveState: SaveState;

  initApi: (ctx: PluginCtx) => void;
  setSelectedFolder: (id: string | null) => void;
  handleFileClick: (id: string, forceFocus?: boolean) => void;
  closeTab: (id: string) => void;
  setTheme: (theme: EditorTheme) => void;
  setFontSize: (fontSize: number) => void;
  loadTree: () => Promise<void>;
  createFile: (parentId: string, name: string, type: NodeType) => Promise<void>;
  renameFile: (id: string, name: string) => Promise<void>;
  saveContent: (id: string, content: string) => void;
  deleteFile: (id: string) => Promise<void>;

  _saveTimers: Record<string, ReturnType<typeof setTimeout>>;
  _savedBadgeTimer: ReturnType<typeof setTimeout> | null;
};

export function findNode(nodes: FileNode[], id: string): FileNode | null {
  for (const n of nodes) {
    if (n.id === id) return n;
    if (n.children) {
      const found = findNode(n.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function findParentId(
  nodes: FileNode[],
  targetId: string,
  parentId = "",
): string {
  for (const n of nodes) {
    if (n.id === targetId) return parentId;
    if (n.children) {
      const found = findParentId(n.children, targetId, n.id);
      if (found) return found;
    }
  }
  return "";
}

function updateNodeRec(
  nodes: FileNode[],
  id: string,
  patch: Partial<FileNode>,
): FileNode[] {
  return nodes.map((n) => {
    if (n.id === id) return { ...n, ...patch };
    if (n.children)
      return { ...n, children: updateNodeRec(n.children, id, patch) };
    return n;
  });
}

function removeNodeRec(nodes: FileNode[], id: string): FileNode[] {
  return nodes
    .filter((n) => n.id !== id)
    .map((n) =>
      n.children ? { ...n, children: removeNodeRec(n.children, id) } : n,
    );
}

function setSavedState(set: any, get: any) {
  const oldTimer = get()._savedBadgeTimer as ReturnType<typeof setTimeout> | null;
  if (oldTimer) clearTimeout(oldTimer);

  const next = setTimeout(() => {
    set({ saveState: "idle", _savedBadgeTimer: null });
  }, 900);

  set({ saveState: "saved", _savedBadgeTimer: next });
}

export const useEditorStore = create<EditorState>((set, get) => ({
  api: null,

  tree: [],
  selectedFolderId: null,
  openTabs: [],
  activeFileId: null,
  theme: "vs-dark",
  fontSize: 14,
  saveState: "idle",

  _saveTimers: {},
  _savedBadgeTimer: null,

  initApi: (ctx) => {
    set({ api: createEditorApi(ctx) });
  },

  setSelectedFolder: (id) => {
    if (get().selectedFolderId === id) return;
    set({ selectedFolderId: id });
  },

  handleFileClick: (id, _forceFocus = false) => {
    const node = findNode(get().tree, id);
    if (!node || node.type !== "file") {
      set({ selectedFolderId: id });
      return;
    }

    set((s) => ({
      selectedFolderId: id,
      activeFileId: id,
      openTabs: s.openTabs.includes(id) ? s.openTabs : [...s.openTabs, id],
    }));
  },

  closeTab: (id) => {
    set((s) => {
      const nextTabs = s.openTabs.filter((t) => t !== id);
      if (s.activeFileId !== id) return { openTabs: nextTabs };

      const closedIndex = s.openTabs.indexOf(id);
      const fallback =
        s.openTabs[closedIndex + 1] ?? s.openTabs[closedIndex - 1] ?? null;

      return {
        openTabs: nextTabs,
        activeFileId: fallback,
      };
    });
  },

  setTheme: (theme) => set({ theme }),
  setFontSize: (fontSize) => set({ fontSize: Math.min(28, Math.max(10, fontSize)) }),

  loadTree: async () => {
    const api = get().api;
    if (!api) throw new Error("API not initialized");
    const res = await api.getTree();
    const nextTree = res.tree;

    set((s) => {
      const nextTabs = s.openTabs.filter((id) => {
        const node = findNode(nextTree, id);
        return Boolean(node && node.type === "file");
      });

      let nextActive = s.activeFileId;
      if (!nextActive || !nextTabs.includes(nextActive)) {
        nextActive = nextTabs[0] ?? null;
      }

      let nextSelected = s.selectedFolderId;
      if (!nextSelected || !findNode(nextTree, nextSelected)) {
        nextSelected = nextTree[0]?.id ?? null;
      }

      return {
        tree: nextTree,
        openTabs: nextTabs,
        activeFileId: nextActive,
        selectedFolderId: nextSelected,
      };
    });
  },

  createFile: async (parentId, name, type) => {
    const api = get().api;
    if (!api) throw new Error("API not initialized");
    const trimmed = name.trim();
    if (!trimmed) throw new Error("Name is required");

    await api.createNode(parentId, trimmed, type);
    await get().loadTree();
  },

  renameFile: async (id, name) => {
    const api = get().api;
    if (!api) throw new Error("API not initialized");
    const trimmed = name.trim();
    if (!trimmed) throw new Error("Name is required");

    await api.renameNode(id, trimmed);
    set((s) => ({ tree: updateNodeRec(s.tree, id, { name: trimmed }) }));
  },

  // Autosave example: debounce 700ms per file id
  saveContent: (id, content) => {
    const api = get().api;
    if (!api) throw new Error("API not initialized");

    // Update local tree immediately
    set((s) => ({
      tree: updateNodeRec(s.tree, id, { content }),
      saveState: "saving",
    }));

    const timers = get()._saveTimers;
    if (timers[id]) clearTimeout(timers[id]);

    const t = setTimeout(async () => {
      const node = findNode(get().tree, id);
      if (!node || node.type !== "file") return;
      try {
        await api.updateFileContent(id, node.content ?? "");
        setSavedState(set, get);
      } catch {
        set({ saveState: "error" });
      }
    }, 700);

    set((s) => ({ _saveTimers: { ...s._saveTimers, [id]: t } }));
  },

  deleteFile: async (id) => {
    const api = get().api;
    if (!api) throw new Error("API not initialized");

    await api.deleteNode(id);

    set((s) => ({ tree: removeNodeRec(s.tree, id) }));
    await get().loadTree();
  },
}));
