import { useEffect, useState } from "react";
import {
  useEditorStore,
  findNode,
  findParentId,
  type FileNode,
} from "../../../store/editor.store";
import {
  FiChevronRight,
  FiChevronDown,
  FiFilePlus,
  FiFolderPlus,
  FiFolder,
  FiFile,
} from "react-icons/fi";
import { VscCollapseAll } from "react-icons/vsc";

/* ================= NODE ITEM ================= */

function NodeItem({
  node,
  depth,
  collapseSignal,
}: {
  node: FileNode;
  depth: number;
  collapseSignal: number;
}) {
  const selectedFolderId = useEditorStore((s) => s.selectedFolderId);
  const setSelectedFolder = useEditorStore((s) => s.setSelectedFolder);
  const renameFile = useEditorStore((s) => s.renameFile);
  const handleFileClick = useEditorStore((s) => s.handleFileClick);
  const activeFileId = useEditorStore((s) => s.activeFileId);

  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(node.name);

  useEffect(() => {
    if (collapseSignal > 0) setExpanded(false);
  }, [collapseSignal]);

  const isFolder = node.type === "folder";
  const isActiveFile = node.type === "file" && activeFileId === node.id;
  const isSelected = selectedFolderId === node.id && !isActiveFile;

  const saveRename = async () => {
    const trimmed = value.trim();
    setEditing(false);

    if (!trimmed || trimmed === node.name) {
      setValue(node.name);
      return;
    }

    try {
      await renameFile(node.id, trimmed);
    } catch {
      setValue(node.name);
    }
  };

  return (
    <div>
      <div
        className={`flex items-center gap-1 py-[3px] pr-2 cursor-pointer select-none ${
          isActiveFile
            ? "bg-[#094771] text-white"
            : isSelected
              ? "bg-[#37373d] text-[#cccccc]"
              : "text-[#cccccc] hover:bg-[#2a2d2e]"
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={(e) => {
          if (editing) return;

          if (isFolder) {
            setExpanded((p) => !p);
            setSelectedFolder(node.id);
            return;
          }

          setSelectedFolder(node.id);
          handleFileClick(node.id, e.ctrlKey || e.metaKey);
        }}
        onDoubleClick={() => setEditing(true)}
      >
        {/* Chevron */}
        <span className="w-4 flex justify-center">
          {isFolder &&
            (expanded ? (
              <FiChevronDown size={14} />
            ) : (
              <FiChevronRight size={14} />
            ))}
        </span>

        {/* Icon */}
        <span className="w-[18px] flex justify-center">
          {isFolder ? <FiFolder size={14} /> : <FiFile size={14} />}
        </span>

        {/* Name / Inline Edit */}
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={saveRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveRename();
              if (e.key === "Escape") {
                setEditing(false);
                setValue(node.name);
              }
            }}
            autoFocus
            className="bg-[#3c3c3c] text-white px-1 text-[13px] outline-none border border-[#007acc]"
          />
        ) : (
          <span className="truncate text-[13px]">{node.name}</span>
        )}
      </div>

      {isFolder &&
        expanded &&
        node.children?.map((child) => (
          <NodeItem
            key={child.id}
            node={child}
            depth={depth + 1}
            collapseSignal={collapseSignal}
          />
        ))}
    </div>
  );
}

/* ================= EXPLORER ================= */

export default function FileExplorer() {
  const tree = useEditorStore((s) => s.tree);
  const selectedFolderId = useEditorStore((s) => s.selectedFolderId);
  const setSelectedFolder = useEditorStore((s) => s.setSelectedFolder);
  const createFile = useEditorStore((s) => s.createFile);

  const [collapseSignal, setCollapseSignal] = useState(0);

  const [creating, setCreating] = useState<{
    parentId: string;
    type: "file" | "folder";
  } | null>(null);

  const [newName, setNewName] = useState("");

  const root = tree[0];

  const createItem = (type: "file" | "folder") => {
    if (!root) return;

    let parentId = selectedFolderId || root.id;
    const selectedNode = findNode(tree, parentId);

    if (selectedNode?.type === "file") {
      parentId = findParentId(tree, parentId) || root.id;
    }

    setCreating({ parentId, type });
    setNewName(type === "file" ? "untitled.ts" : "new-folder");
  };

  return (
    <div className="w-60 min-w-[200px] bg-[#252526] flex flex-col h-full border-r border-[#1e1e1e] select-none">
      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-2 text-[11px] uppercase tracking-wider text-[#bbbbbb] font-semibold">
        <span>Explorer</span>

        <div className="flex gap-0.5">
          <button
            className="p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]"
            title="New File"
            onClick={() => createItem("file")}
          >
            <FiFilePlus size={15} />
          </button>

          <button
            className="p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]"
            title="New Folder"
            onClick={() => createItem("folder")}
          >
            <FiFolderPlus size={15} />
          </button>

          <button
            className="p-1 rounded hover:bg-[#3c3c3c] text-[#cccccc]"
            title="Collapse All"
            onClick={() => setCollapseSignal((s) => s + 1)}
          >
            <VscCollapseAll size={15} />
          </button>
        </div>
      </div>

      {/* ROOT HEADER */}
      <div
        className={`flex items-center gap-1.5 py-[3px] text-[11px] font-bold uppercase tracking-wider cursor-pointer border-l-2 ${
          selectedFolderId === root?.id
            ? "bg-[#37373d] text-[#cccccc] border-l-[#007acc] pl-[10px]"
            : "text-[#bbbbbb] hover:bg-[#2a2d2e] border-l-transparent pl-3"
        }`}
        onClick={() => root && setSelectedFolder(root.id)}
      >
        <FiChevronDown size={12} />
        <span>{root?.name ?? "Project"}</span>
      </div>

      {/* TREE */}
      <div className="flex-1 overflow-y-auto py-1 custom-scrollbar">
        {!root && (
          <div className="px-3 py-2 text-[12px] text-[#969696]">
            Loading files...
          </div>
        )}

        {root?.children?.map((child) => (
          <NodeItem
            key={child.id}
            node={child}
            depth={0}
            collapseSignal={collapseSignal}
          />
        ))}

        {/* INLINE CREATE INPUT */}
        {creating && (
          <div className="px-4 py-1">
            <input
              autoFocus
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onBlur={async () => {
                if (!newName.trim()) {
                  setCreating(null);
                  return;
                }

                await createFile(
                  creating.parentId,
                  newName.trim(),
                  creating.type,
                );

                setCreating(null);
              }}
              onKeyDown={async (e) => {
                if (e.key === "Enter") {
                  if (newName.trim()) {
                    await createFile(
                      creating.parentId,
                      newName.trim(),
                      creating.type,
                    );
                  }
                  setCreating(null);
                }

                if (e.key === "Escape") setCreating(null);
              }}
              className="w-full bg-[#3c3c3c] text-white px-1 py-[2px] text-[13px] outline-none border border-[#007acc]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
