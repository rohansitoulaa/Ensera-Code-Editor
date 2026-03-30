import { useEffect, useState } from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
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
import { getEditorThemePalette } from "../../../lib/theme";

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
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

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

  const backgroundColor = isActiveFile
    ? palette.accentSurface
    : isSelected
      ? palette.panelHoverBg
      : "transparent";
  const color = isActiveFile ? palette.textPrimary : palette.textSecondary;

  return (
    <div>
      <div
        className="flex cursor-pointer items-center gap-1 py-[3px] pr-2 select-none"
        style={{
          paddingLeft: `${depth * 16 + 8}px`,
          backgroundColor,
          color,
        }}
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
        <span className="flex w-4 justify-center">
          {isFolder &&
            (expanded ? (
              <FiChevronDown size={14} />
            ) : (
              <FiChevronRight size={14} />
            ))}
        </span>

        <span className="flex w-[18px] justify-center">
          {isFolder ? <FiFolder size={14} /> : <FiFile size={14} />}
        </span>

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
            className="px-1 text-[13px] outline-none"
            style={{
              backgroundColor: palette.shellBg,
              color: palette.textPrimary,
              border: `1px solid ${palette.accentSolid}`,
            }}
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

export default function FileExplorer() {
  const tree = useEditorStore((s) => s.tree);
  const selectedFolderId = useEditorStore((s) => s.selectedFolderId);
  const setSelectedFolder = useEditorStore((s) => s.setSelectedFolder);
  const createFile = useEditorStore((s) => s.createFile);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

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

  const rootSelected = selectedFolderId === root?.id;

  return (
    <div
      className="flex h-full w-60 min-w-[200px] flex-col select-none"
      style={{
        backgroundColor: palette.shellBg,
        borderRight: `1px solid ${palette.border}`,
        color: palette.textPrimary,
      }}
    >
      <div
        className="flex items-center justify-between px-4 py-2 text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: palette.textSecondary }}
      >
        <span>Explorer</span>

        <div className="flex gap-0.5">
          {[
            { title: "New File", icon: <FiFilePlus size={15} />, onClick: () => createItem("file") },
            { title: "New Folder", icon: <FiFolderPlus size={15} />, onClick: () => createItem("folder") },
            { title: "Collapse All", icon: <VscCollapseAll size={15} />, onClick: () => setCollapseSignal((s) => s + 1) },
          ].map((action) => (
            <button
              key={action.title}
              className="rounded p-1"
              style={{ color: palette.textPrimary }}
              title={action.title}
              onClick={action.onClick}
              type="button"
            >
              {action.icon}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex cursor-pointer items-center gap-1.5 border-l-2 py-[3px] text-[11px] font-bold uppercase tracking-wider"
        style={{
          paddingLeft: rootSelected ? 10 : 12,
          backgroundColor: rootSelected ? palette.panelHoverBg : "transparent",
          borderLeftColor: rootSelected ? palette.accentSolid : "transparent",
          color: rootSelected ? palette.textPrimary : palette.textSecondary,
        }}
        onClick={() => root && setSelectedFolder(root.id)}
      >
        <FiChevronDown size={12} />
        <span>{root?.name ?? "Project"}</span>
      </div>

      <div className="custom-scrollbar flex-1 overflow-y-auto py-1">
        {!root && (
          <div
            className="px-3 py-2 text-[12px]"
            style={{ color: palette.textMuted }}
          >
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
              className="w-full px-1 py-[2px] text-[13px] outline-none"
              style={{
                backgroundColor: palette.panelBg,
                color: palette.textPrimary,
                border: `1px solid ${palette.accentSolid}`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
