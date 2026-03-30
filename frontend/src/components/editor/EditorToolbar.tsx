import { usePluginTheme } from "@ensera/plugin-frontend";
import { useEditorStore } from "../../store/editor.store";
import { getEditorThemePalette } from "../../lib/theme";

export default function EditorToolbar() {
  const fontSize = useEditorStore((s) => s.fontSize);
  const setFontSize = useEditorStore((s) => s.setFontSize);
  const saveState = useEditorStore((s) => s.saveState);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  return (
    <div
      className="flex justify-between items-center px-3 py-2 border-b"
      style={{
        borderColor: palette.border,
        backgroundColor: palette.shellBg,
        color: palette.textPrimary,
      }}
    >
      <div className="flex items-center gap-3">
        <span
          className="text-xs font-semibold uppercase tracking-[0.15em]"
          style={{ color: palette.textSecondary }}
        >
          Explorer
        </span>

        <div className="flex items-center gap-2 text-sm">
          <span style={{ color: palette.textSecondary }}>Font</span>
          <input
            type="range"
            min={12}
            max={20}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
          <span>{fontSize}</span>
        </div>
      </div>

      <div className="text-sm" style={{ color: palette.textSecondary }}>
        {saveState === "saving" && "Saving..."}
        {saveState === "saved" && "Saved"}
        {saveState === "error" && "Error"}
      </div>
    </div>
  );
}
