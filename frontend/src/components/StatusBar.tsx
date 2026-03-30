import { usePluginTheme } from "@ensera/plugin-frontend";
import { useEditorStore, findNode } from "../store/editor.store";
import { getLanguage } from "../lib/languageMap";
import { getEditorThemePalette } from "../lib/theme";

export default function StatusBar() {
  const activeFileId = useEditorStore((s) => s.activeFileId);
  const fontSize = useEditorStore((s) => s.fontSize);
  const setFontSize = useEditorStore((s) => s.setFontSize);
  const tree = useEditorStore((s) => s.tree);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  const file = activeFileId ? findNode(tree, activeFileId) : null;

  return (
    <div
      className="h-[24px] flex items-center justify-between px-3 text-[12px] flex-shrink-0 select-none"
      style={{
        backgroundColor: palette.accentSolid,
        color: palette.accentText,
      }}
    >
      <div className="flex items-center gap-4">
        {file ? (
          <span className="opacity-90">{file.name}</span>
        ) : (
          <span className="opacity-70">No file open</span>
        )}
      </div>
      <div className="flex items-center gap-3">
        {file && (
          <span className="opacity-80 capitalize">{getLanguage(file.name)}</span>
        )}
        <div className="flex items-center gap-1.5 opacity-80">
          <button
            onClick={() => setFontSize(Math.max(10, fontSize - 1))}
            className="hover:opacity-100 px-0.5"
            title="Decrease font size"
            type="button"
          >
            A-
          </button>
          <span className="text-[11px]">{fontSize}px</span>
          <button
            onClick={() => setFontSize(Math.min(28, fontSize + 1))}
            className="hover:opacity-100 px-0.5"
            title="Increase font size"
            type="button"
          >
            A+
          </button>
        </div>
      </div>
    </div>
  );
}
