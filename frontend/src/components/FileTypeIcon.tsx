import { FileIcon, defaultStyles, type DefaultExtensionType } from "react-file-icon";

export default function FileTypeIcon({ name }: { name: string }) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  const extension = ext as DefaultExtensionType;
  const style = defaultStyles[extension] ?? {};

  return (
    <div style={{ width: 16, height: 16 }}>
      <FileIcon extension={extension} {...style} />
    </div>
  );
}
