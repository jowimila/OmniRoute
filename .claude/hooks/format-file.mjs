// PostToolUse (Edit|Write): run the project's Prettier on the edited file.
// Never blocks, and does nothing when dependencies are not installed.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const file = input.tool_input?.file_path;
const prettier = join(root, "node_modules", "prettier", "bin", "prettier.cjs");

if (file && /\.(?:[jt]sx?|mjs|json|md|ya?ml|css)$/.test(file) && existsSync(prettier)) {
  const path = resolve(root, file);
  const inside = relative(root, path);
  if (!inside.startsWith("..") && !isAbsolute(inside) && existsSync(path)) {
    try {
      execFileSync(process.execPath, [prettier, "--write", path], { cwd: root, stdio: "pipe" });
    } catch (error) {
      console.error(`Prettier could not format ${inside}: ${error.stderr ?? error.message}`);
    }
  }
}
