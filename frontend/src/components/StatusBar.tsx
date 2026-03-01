import { useEditorStore, findNode } from "../store/editor.store";
import { getLanguage } from "../lib/languageMap";

export default function StatusBar() {
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const theme = useEditorStore((s) => s.theme);
  const setTheme = useEditorStore((s) => s.setTheme);
  const fontSize = useEditorStore((s) => s.fontSize);
  const setFontSize = useEditorStore((s) => s.setFontSize);
  const tree = useEditorStore((s) => s.tree);

  const file = activeFileId ? findNode(tree, activeFileId) : null;

  return (
    <div className="h-[24px] bg-[#007acc] flex items-center justify-between px-3 text-white text-[12px] flex-shrink-0 select-none">
      <div className="flex items-center gap-4">
        {file ? (
          <span className="opacity-90">{file.name}</span>
        ) : (
          <span className="opacity-70">No file open</span>
        )}
      </div>
      <div className="flex items-center gap-3">
        {file && (
          <span className="opacity-80 capitalize">
            {getLanguage(file.name)}
          </span>
        )}
        <div className="flex items-center gap-1.5 opacity-80">
          <button
            onClick={() => setFontSize(Math.max(10, fontSize - 1))}
            className="hover:opacity-100 px-0.5"
            title="Decrease font size"
          >
            A-
          </button>
          <span className="text-[11px]">{fontSize}px</span>
          <button
            onClick={() => setFontSize(Math.min(28, fontSize + 1))}
            className="hover:opacity-100 px-0.5"
            title="Increase font size"
          >
            A+
          </button>
        </div>
        <button
          onClick={() => setTheme(theme === "vs-dark" ? "vs-light" : "vs-dark")}
          className="hover:opacity-100 opacity-80"
          title="Toggle theme"
        >
          {theme === "vs-dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}
