// PreToolUse (Edit|Write): keep secrets and the lockfile from being edited by hand.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path ?? "";
const name = basename(file.replaceAll("\\", "/"));
const isEnv = /^\.env(\..+)?$/.test(name) && !name.endsWith(".example");

if (isEnv || name === "package-lock.json") {
  console.error(
    isEnv
      ? `Blocked: ${name} holds secrets. Ask the user to edit it, or change .env.example.`
      : `Blocked: do not hand-edit ${name}. Let npm regenerate it.`
  );
  process.exit(2);
}
