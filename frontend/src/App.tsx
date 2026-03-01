import { useEffect } from "react";
import { type PluginCtx } from "@ensera/plugin-frontend";
import EditorPage from "./Editor";
import { useEditorStore } from "./store/editor.store";

function App({ ctx }: { ctx: PluginCtx }) {
  const initApi = useEditorStore((s) => s.initApi);
  const loadTree = useEditorStore((s) => s.loadTree);

  useEffect(() => {
    initApi(ctx);
    loadTree().catch((err) => {
      // eslint-disable-next-line no-console
      console.error("Failed to load editor tree:", err);
    });
  }, [ctx, initApi, loadTree]);

  return (
    <div style={{ fontFamily: "ui-sans-serif" }}>
      {/* {ctx.featureSlug}
       */}
      <EditorPage />
    </div>
  );
}

export default App;
