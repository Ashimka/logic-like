import { fileURLToPath } from "url";
import path from "path";

export function isMainModule(importMetaUrl: string): boolean {
  const thisFile = fileURLToPath(importMetaUrl);
  const argv1 = process.argv[1];
  if (!argv1) return false;

  const stripFileProtocol = (p: string) =>
    p.startsWith("file://") ? fileURLToPath(p) : p;

  const normalizedArgv = path.resolve(stripFileProtocol(argv1));
  const normalizedThis = path.resolve(thisFile);

  return process.platform === "win32"
    ? normalizedArgv.toLowerCase() === normalizedThis.toLowerCase()
    : normalizedArgv === normalizedThis;
}
