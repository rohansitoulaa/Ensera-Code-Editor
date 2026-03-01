import { useEditorStore, findNode } from "../store/editor.store";
import { FiX } from "react-icons/fi";

/* ========== Tab File Dot ========== */

function TabDot({ name }: { name: string }) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  const colorMap: Record<string, string> = {
    ts: "#3178c6",
    tsx: "#3178c6",
    js: "#f0db4f",
    jsx: "#61dafb",
    json: "#cbcb41",
    html: "#e44d26",
    css: "#563d7c",
    scss: "#c6538c",
    md: "#519aba",
    py: "#3572A5",
  };
  return (
    <span
      className="text-[10px] flex-shrink-0"
      style={{ color: colorMap[ext] || "#969696" }}
    >
      ●
    </span>
  );
}

/* ========== Tab Bar ========== */

export default function TabBar() {
  const openTabs = useEditorStore((s) => s.openTabs);
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const handleFileClick = useEditorStore((s) => s.handleFileClick);
  const closeTab = useEditorStore((s) => s.closeTab);
  const tree = useEditorStore((s) => s.tree);

  if (openTabs.length === 0) return null;

  return (
    <div className="flex bg-[#252526] h-[36px] flex-shrink-0 overflow-x-auto overflow-y-hidden custom-scrollbar-x">
      {openTabs.map((id) => {
        const node = findNode(tree, id);
        if (!node) return null;

        const isActive = activeFileId === id;

        return (
          <div
            key={id}
            className={`group relative flex items-center gap-2 pl-3 pr-2 h-full text-[13px] cursor-pointer flex-shrink-0 min-w-0 border-r border-[#252526] ${
              isActive
                ? "bg-[#1e1e1e] text-white"
                : "bg-[#2d2d2d] text-[#969696] hover:bg-[#2a2d2e]"
            }`}
            onClick={() => handleFileClick(id, false)}
          >
            {/* Top accent for active tab */}
            {isActive && (
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#007acc]" />
            )}

            <TabDot name={node.name} />
            <span className="truncate max-w-[120px]">{node.name}</span>

            <button
              className={`p-0.5 rounded flex-shrink-0 transition-colors ${
                isActive
                  ? "hover:bg-[#3c3c3c] opacity-80 hover:opacity-100"
                  : "opacity-0 group-hover:opacity-70 hover:!opacity-100 hover:bg-[#3c3c3c]"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                closeTab(id);
              }}
              title="Close"
            >
              <FiX size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
