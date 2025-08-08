import Icons from "../assets/icons";

export const getFileIconComponent = (fileName: string) => {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (fileName === ".gitignore") return Icons.GitFile;
  if (fileName === "package.json" || fileName === "package-lock.json") return Icons.JsonFile;
  if (fileName === "README.md") return Icons.ReadmeFile;
  if (fileName === "yarn.lock") return Icons.YarnFile;
  if (fileName.includes("tsconfig")) return Icons.JsonFile;
  if (fileName.includes(".env")) return Icons.DefaultFile;

  switch (extension) {
    case "js":
    case "jsx":
      return Icons.JsFile;
    case "ts":
    case "tsx":
      return Icons.JsFile;
    case "css":
    case "scss":
      return Icons.CssFile;
    case "html":
      return Icons.DefaultFile;
    case "json":
      return Icons.JsonFile;
    case "md":
      return Icons.ReadmeFile;
    case "svg":
    case "ico":
    case "png":
    case "jpg":
    case "jpeg":
    case "gif":
      return Icons.ImageFile;
    default:
      return Icons.DefaultFile;
  }
};

export const getExpandIconComponent = (isExpanded: boolean) => {
  return isExpanded ? Icons.ArrowDown : Icons.ArrowRight;
};

export const getDeleteIconComponent = () => {
  return Icons.X;
};