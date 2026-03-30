import { FiX } from "react-icons/fi";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { useEditorStore, findNode } from "../store/editor.store";
import { adaptFileAccent, getEditorThemePalette } from "../lib/theme";

function TabDot({ name }: { name: string }) {
  const theme = usePluginTheme();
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
    py: "#3572a5",
  };

  return (
    <span
      className="text-[10px] flex-shrink-0"
      style={{
        color: adaptFileAccent(colorMap[ext] || "#969696", theme.mode),
      }}
    >
      ●
    </span>
  );
}

export default function TabBar() {
  const openTabs = useEditorStore((s) => s.openTabs);
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const handleFileClick = useEditorStore((s) => s.handleFileClick);
  const closeTab = useEditorStore((s) => s.closeTab);
  const tree = useEditorStore((s) => s.tree);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  if (openTabs.length === 0) return null;

  return (
    <div
      className="flex h-[36px] flex-shrink-0 overflow-x-auto overflow-y-hidden custom-scrollbar-x"
      style={{ backgroundColor: palette.panelBg }}
    >
      {openTabs.map((id) => {
        const node = findNode(tree, id);
        if (!node) return null;

        const isActive = activeFileId === id;

        return (
          <div
            key={id}
            className="group relative flex items-center gap-2 pl-3 pr-2 h-full text-[13px] cursor-pointer flex-shrink-0 min-w-0 border-r"
            style={{
              borderRightColor: palette.border,
              backgroundColor: isActive ? palette.panelAltBg : palette.panelBg,
              color: isActive ? palette.textPrimary : palette.textSecondary,
            }}
            onClick={() => handleFileClick(id, false)}
          >
            {isActive && (
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ backgroundColor: palette.accentSolid }}
              />
            )}

            <TabDot name={node.name} />
            <span className="truncate max-w-[120px]">{node.name}</span>

            <button
              className={`p-0.5 rounded flex-shrink-0 transition-opacity ${
                isActive ? "opacity-80 hover:opacity-100" : "opacity-0 group-hover:opacity-70"
              }`}
              style={{
                backgroundColor: "transparent",
                color: "inherit",
              }}
              onClick={(e) => {
                e.stopPropagation();
                closeTab(id);
              }}
              title="Close"
              type="button"
            >
              <FiX size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
