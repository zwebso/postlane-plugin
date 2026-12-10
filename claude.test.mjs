import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const claude = join(root, "claude");

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

test("the Claude skill matches the shared skill", () => {
  assert.equal(
    readFileSync(join(claude, "skills/postlane/SKILL.md"), "utf8"),
    readFileSync(join(root, "skills/postlane/SKILL.md"), "utf8"),
  );
});

// The Claude directory refuses any plugin that may read a credential from the user's machine.
test("the Claude plugin reads no credential from the user's machine", () => {
  for (const path of files(claude)) {
    if (path.endsWith(".png")) continue;
    const text = readFileSync(path, "utf8");
    assert.doesNotMatch(text, /POSTLANE_API_KEY|process\.env|\$\{?[A-Z][A-Z0-9_]{2,}|mcpServers/, path);
  }
});
