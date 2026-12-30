// PreToolUse (Bash): CLAUDE.md Hard Rule #22 bans git stash, the stash is shared across worktrees.
// Read-only `stash list` and `stash show` stay allowed.
import { readFileSync } from "node:fs";

const command = JSON.parse(readFileSync(0, "utf8")).tool_input?.command ?? "";
const stash =
  /(?:^|[;&|(\n`])\s*(?:\w+=\S*\s+)*git(?:\s+-[Cc]\s+(?:"[^"]*"|'[^']*'|\S+)|\s+--\S+)*\s+stash\b(?!\s+(?:list|show)\b)/;

// Blank out quoted text so that merely mentioning the command (grep, commit message) passes.
const unquoted = command.replace(/'[^']*'|"(?:\\.|[^"\\])*"/g, '""');

if (stash.test(unquoted)) {
  console.error(
    "Blocked: git stash is banned in this repo (CLAUDE.md Hard Rule #22). " +
      "Use `git diff <ref> -- <path>` or `git show <ref>:<path>` instead."
  );
  process.exit(2);
}
