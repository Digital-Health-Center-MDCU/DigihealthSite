// Guards the agent setup: a rule or skill with no frontmatter never loads.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");

/** @param {string} file */
function frontmatter(file) {
  const match = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/);
  assert.ok(match, `${file} has no frontmatter`);
  return match[1];
}

/** @param {string} dir @returns {string[]} */
function markdownIn(dir) {
  const full = join(root, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full, { recursive: true, encoding: "utf8" })
    .filter((name) => name.endsWith(".md"))
    .map((name) => join(full, name));
}

test("every rule says what it is and which paths it covers", () => {
  const rules = markdownIn(".claude/rules");
  assert.ok(rules.length > 0, "no rules found");
  for (const rule of rules) {
    const meta = frontmatter(rule);
    assert.match(meta, /^description: \S/m, rule);
    assert.match(meta, /^paths:/m, rule);
  }
});

test("every skill, command and subagent has a description", () => {
  const files = [
    // A skill's reference pages load from its SKILL.md and need no frontmatter.
    ...markdownIn(".claude/skills").filter((file) => file.endsWith("SKILL.md")),
    ...markdownIn(".claude/commands"),
    ...markdownIn(".claude/agents"),
  ];
  for (const file of files) {
    assert.match(frontmatter(file), /^description: \S/m, file);
  }
});

// A floating tag can move, and old actions/checkout cannot fetch this SHA-256 repo.
test("every workflow action is pinned to a commit hash", () => {
  const dir = join(root, ".github/workflows");
  for (const name of readdirSync(dir)) {
    const lines = readFileSync(join(dir, name), "utf8").split("\n");
    for (const line of lines.filter((l) => /^\s*-?\s*uses:/.test(l))) {
      assert.match(
        line,
        /uses: [\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+/,
        `${name}: ${line.trim()}`,
      );
    }
  }
});

test("AGENTS.md lists the commands in package.json", () => {
  const agents = readFileSync(join(root, "AGENTS.md"), "utf8");
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  for (const script of ["test", "lint", "typecheck", "format"]) {
    assert.ok(pkg.scripts[script], `package.json has no ${script} script`);
    assert.ok(
      agents.includes(`npm run ${script}`) || agents.includes(`npm ${script}`),
      `AGENTS.md does not mention ${script}`,
    );
  }
});
