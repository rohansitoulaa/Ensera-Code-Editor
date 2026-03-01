import { useEditorStore } from "../../store/editor.store";

export default function EditorToolbar() {
  const theme = useEditorStore((s) => s.theme);
  const setTheme = useEditorStore((s) => s.setTheme);
  const fontSize = useEditorStore((s) => s.fontSize);
  const setFontSize = useEditorStore((s) => s.setFontSize);
  const saveState = useEditorStore((s) => s.saveState);

  return (
    <div className="flex justify-between items-center px-3 py-2 border-b border-slate-800 bg-slate-950">
      <div className="flex items-center gap-2">
        <button
          className="bg-slate-800 px-3 py-1 rounded text-sm hover:bg-slate-700"
          onClick={() => setTheme(theme === "vs-dark" ? "vs-light" : "vs-dark")}
        >
          Theme: {theme === "vs-dark" ? "Dark" : "Light"}
        </button>

        <div className="flex items-center gap-2 text-sm">
          Font
          <input
            type="range"
            min={12}
            max={20}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
          {fontSize}
        </div>
      </div>

      <div className="text-sm text-slate-400">
        {saveState === "saved" && "Saved"}
      </div>
    </div>
  );
}
