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
/** @param {string} line @returns {string | null} what is wrong with a workflow line, if anything */
function actionProblem(line) {
  if (/^\s*#/.test(line) || !/\buses"?\s*:/.test(line)) return null;
  const pin = line.match(
    /uses: ([\w./-]+)@[0-9a-f]{40} # v(\d+)\.(\d+)\.(\d+)/,
  );
  if (!pin) return "not pinned to a commit hash";
  const [, action, major, minor, patch] = pin;
  const version = Number(major) * 1e6 + Number(minor) * 1e3 + Number(patch);
  if (action === "actions/checkout" && version < 6_000_003)
    return "actions/checkout is older than v6.0.3";
  return null;
}

test("a workflow line with an unpinned or too-old action is flagged", () => {
  const hash = "3d3c42e5aac5ba805825da76410c181273ba90b1";
  assert.equal(
    actionProblem(`      - uses: actions/checkout@${hash} # v7.0.1`),
    null,
  );
  assert.equal(
    actionProblem(`      - uses: actions/checkout@${hash} # v6.0.3`),
    null,
  );
  assert.equal(
    actionProblem("        # uses: some/action@<sha>  # v2.x.x"),
    null,
  );
  assert.ok(actionProblem("      - uses: actions/setup-node@v4"));
  assert.ok(actionProblem("      - {uses: actions/checkout@v5}"));
  assert.ok(actionProblem('      - "uses": actions/checkout@v5'));
  assert.ok(actionProblem(`      - uses: actions/checkout@${hash} # v4.2.2`));
  assert.ok(actionProblem(`      - uses: actions/checkout@${hash} # v6.0.2`));
});

test("every workflow action is pinned to a commit hash", () => {
  const dir = join(root, ".github/workflows");
  for (const name of readdirSync(dir)) {
    for (const line of readFileSync(join(dir, name), "utf8").split("\n")) {
      assert.equal(actionProblem(line), null, `${name}: ${line.trim()}`);
    }
  }
});

test("AGENTS.md lists the commands in package.json", () => {
  const agents = readFileSync(join(root, "AGENTS.md"), "utf8");
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  for (const script of ["test", "lint", "typecheck", "format"]) {
    assert.ok(pkg.scripts[script], `package.json has no ${script} script`);
    assert.ok(
      agents.includes(`pnpm run ${script}`) ||
        agents.includes(`pnpm ${script}`),
      `AGENTS.md does not mention ${script}`,
    );
  }
});
