import { useEffect } from "react";
import {
  type PluginCtx,
  usePluginTheme,
} from "@ensera/plugin-frontend";
import EditorPage from "./Editor";
import { useEditorStore } from "./store/editor.store";
import { getEditorThemePalette } from "./lib/theme";

function App({ ctx }: { ctx: PluginCtx }) {
  const initApi = useEditorStore((s) => s.initApi);
  const loadTree = useEditorStore((s) => s.loadTree);
  const setTheme = useEditorStore((s) => s.setTheme);
  const theme = usePluginTheme();
  const palette = getEditorThemePalette(theme.mode);

  useEffect(() => {
    initApi(ctx);
    loadTree().catch((err) => {
      console.error("Failed to load editor tree:", err);
    });
  }, [ctx, initApi, loadTree]);

  useEffect(() => {
    setTheme(theme.mode === "dark" ? "vs-dark" : "vs-light");
  }, [setTheme, theme.mode]);

  return (
    <div
      style={{
        fontFamily: "ui-sans-serif",
        backgroundColor: palette.appBg,
        color: palette.textPrimary,
      }}
    >
      <EditorPage />
    </div>
  );
}

export default App;
