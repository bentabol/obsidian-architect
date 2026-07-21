# obsidian-architect

A [Claude Code](https://docs.claude.com/en/docs/claude-code) skill that scans a
codebase and generates (or updates) an architecture note inside an
Obsidian-style Markdown vault: a Mermaid module diagram, a component-by-component
breakdown, a data-flow summary, and wikilinks back into your vault's projects
and resources notes.

It's meant for the "I just finished a big iteration and want a durable map of
this codebase living in my second brain, not lost in a README" moment, or for
picking a project back up after weeks away.

## What it actually is

This is a **pure prompt skill** — a single `SKILL.md` that Claude Code loads
and follows. There is no executable code behind it: no parser, no AST walker,
no script that runs on its own. When triggered, Claude reads the instructions
in `SKILL.md` and then uses its normal tools (Glob, Grep, Read) to scan your
project and write the note itself, following the anti-hallucination guards
described in the skill (cite file:line, don't describe unread code, don't
invent dependencies that aren't in the manifest).

Because it's prose interpreted by a model rather than code, there is nothing
here to unit test in the traditional sense — see [Testing](#testing) below for
what "verification" means for a skill like this.

## Install

Copy the skill folder into your own vault's `.claude/skills/` directory:

```bash
cp -r skills/obsidian-architect /path/to/your-vault/.claude/skills/
```

Claude Code will pick it up automatically. Trigger it with:

```
/obsidian-architect <path_to_project>
```

or just say `obsidian-architect:` followed by what you want scanned.

## What you get

For each project scanned, it creates or updates
`<ProjectsFolder>/<ProjectName>/architecture.md` with:

- **Stack** — language, frameworks, runtime, detected from your manifest file
  (`package.json`, `pyproject.toml`, `requirements.txt`, `Cargo.toml`, ...).
- **Module map** — a Mermaid `graph TD` diagram, capped at ~12 nodes (grouped
  if the project is bigger).
- **Main components** — one entry per top-level file/module, with its
  responsibility, dependencies (as `[[wikilinks]]` to other components), and
  exports.
- **Data flow** — a short narrative of how input travels from entry point to
  output.
- **Detected design decisions** and a **critical external dependencies**
  table.
- **Vault connections** — proposed wikilinks to your existing project and
  resource notes (it proposes, it doesn't auto-create notes for links that
  don't exist yet).
- A **"verify before applying"** section listing concrete claims worth
  double-checking against the actual code.

If a note already exists, it preserves any section you've hand-edited and
marked with `<!-- preserve -->`, and only overwrites the generated parts.

## Example

`examples/demo-input/` is a tiny synthetic Next.js/TypeScript project (a fake
"task board" app — five files, nothing real) included purely so you can see
the shape of the output without pointing the skill at your own code first.

`examples/demo-output/architecture.md` is the note the skill would produce for
that demo project: a five-node Mermaid diagram, one entry per component, and
the full section structure described above.

## Known limitations

1. **Very large codebases (>500 files)** — the Mermaid diagram loses value.
   Scan by subdirectory instead (`/src/components/`, `/src/lib/`).
2. **Polyglot repos** (e.g. TypeScript + Python + Rust in one project) — one
   pass per language; the graphs aren't cross-referenced.
3. **Doesn't scan `node_modules` / `venv` / `target`** — always excluded.

## Testing

There's no application code to run `pytest`/`jest` against — the entire
"implementation" is the instructions in `skills/obsidian-architect/SKILL.md`.
The way to verify a change to the skill is behavioral: run it against a real
(or the included demo) project and check the output against the anti-
hallucination guards — does it cite `file:line` for concrete claims, does it
avoid describing files it only found via glob, does it skip dependencies not
present in the manifest. `examples/demo-output/architecture.md` is a worked
reference for what "correct" looks like against `examples/demo-input/`.

## License

MIT — see [LICENSE](LICENSE).
