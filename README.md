# Yeeflow App Builder Plugin

Use Yeeflow in Codex to build applications, manage records and handle approval tasks. **Install from `stable` for Codex 2.0.7.** If your marketplace already tracks `stable`, [update your existing installation](#update-an-existing-installation).

## Version and packages

| Codex branch | Version | Skills | Purpose |
| --- | --- | --- | --- |
| [stable](https://github.com/Yeeflow/app-builder-plugin/tree/stable/dist/yeeflow-app-builder-plugin) | **2.0.7** | 2 | Recommended for installation and upgrades |
| [main](https://github.com/Yeeflow/app-builder-plugin/tree/main/dist/yeeflow-app-builder-plugin) | **2.0.7** | 2 | Integration and testing of upcoming changes |

Both branches use the same plugin ID, `yeeflow-app-builder@yeeflow`, and [marketplace entry](.agents/plugins/marketplace.json). Version 2.0.7 connects to Yeeflow production through `yeeflow_mcp`.

### What changed in Codex 2.0.7

New gallery views use the list’s `Title` field by default. You can choose another field, even if it does not appear on the card. If the list has no `Title` field, specify a title field when creating the gallery. Existing views keep their settings.

Install from the [stable marketplace](#install-in-codex-app). Historical ZIP files have been removed from `dist/`. For an older version, use the corresponding Git tag when available.

### Moving from 1.20.2

The 31 specialist skills are now organized into two workflows. [Builder](dist/yeeflow-app-builder-plugin/skills/yeeflow-builder/SKILL.md) uses the bundled SDK to plan and validate application changes. [Worker](dist/yeeflow-app-builder-plugin/skills/yeeflow-worker/SKILL.md) handles records, tasks, sharing and administration. Update saved prompts that name a 1.x skill to describe the outcome you need from Builder or Worker.

If you need the [1.20.2 release](docs/releases/yeeflow-app-builder-v1.20.2.md), use the Git tag `yeeflow-app-builder-plugin-v1.20.2`. A marketplace pinned to this tag stays on 1.20.2.

| Host | Marketplace / plugin | Package |
| --- | --- | --- |
| Codex | `yeeflow` / `yeeflow-app-builder` | `dist/yeeflow-app-builder-plugin` |
| Claude | `yeeflow-claude` / `yeeflow` (1.20.2) | `dist/yeeflow-claude-plugin` |
| Grok Bot and Cursor | `yeeflow-cursor` / `yeeflow` (1.20.2) | `dist/yeeflow-cursor-plugin` |

## Install in Codex App

### New GitHub installation

In Codex, add the Git marketplace using the settings below. Use a GitHub account with access to the repository.

```text
Source: https://github.com/Yeeflow/app-builder-plugin.git
Git ref: stable
Sparse paths:
  .agents/plugins
  dist/yeeflow-app-builder-plugin
```

Install **Yeeflow** from the marketplace. For a new CLI installation of 2.0.7, run the following commands.

```sh
codex plugin marketplace add Yeeflow/app-builder-plugin --ref stable --sparse .agents/plugins --sparse dist/yeeflow-app-builder-plugin
codex plugin add yeeflow-app-builder@yeeflow --json
```

### New installation from a local checkout

If you already have a checkout of this repository and have not registered the `yeeflow` marketplace, run these commands from the repository root. The checkout must contain `.agents/plugins/marketplace.json` and `dist/yeeflow-app-builder-plugin`.

```sh
git branch --show-current
codex plugin marketplace add "$PWD" --json
codex plugin add yeeflow-app-builder@yeeflow --json
```

### Update an existing installation

Run `codex plugin marketplace list --json` to check the source of the `yeeflow` marketplace. Refresh the source you already use.

- **GitHub marketplace** — Run `codex plugin marketplace upgrade yeeflow --json`. This refreshes the configured Git ref. A tag stays pinned to that release.
- **Local checkout** — In the marketplace repository, check the branch with `git branch --show-current` and update it with `git pull --ff-only`. To follow the installation channel from a clean checkout, run `git switch stable` before pulling. For a standalone directory without Git, refresh the local files from the intended release.

Then install the refreshed version and check the result.

```sh
codex plugin add yeeflow-app-builder@yeeflow --json
codex plugin list --marketplace yeeflow --json
```

For `stable`, confirm that `yeeflow-app-builder@yeeflow` shows version `2.0.7` and `enabled: true`. Start a new conversation to load the updated skills.

**If the Git checkout times out**, run `codex plugin list --marketplace yeeflow --json` to see which version is installed. A failed refresh can leave the previous snapshot in place. Retry the marketplace upgrade when the GitHub connection is stable, then repeat the install and version check. If the version stays at 1.20.2, check for a pinned tag or an outdated local checkout.

### Check your Yeeflow connection

Both branches use `yeeflow_mcp` at `https://api.yeeflow.com/v1/mcp`. Complete OAuth in Codex when prompted. Test with a read-only request such as “List my Yeeflow workspaces.” If your host offers multiple connections, specify the account and organization. The 2.0 skills instruct Codex to keep related operations on the selected connection and ask for clarification when the target is ambiguous.

## ChatGPT Web package

GitHub updates apply to the repository marketplace. ChatGPT installations and OpenAI store listings follow their own update process. The Git marketplace uses `yeeflow-app-builder` to preserve existing installations. The production store package uses `yeeflow` and declares the MCP server directly.

## Install in Claude

Claude uses its own marketplace and package on `main` and `stable`. For Claude Code, run the following commands.

```sh
claude plugin marketplace add Yeeflow/app-builder-plugin#stable
claude plugin install yeeflow@yeeflow-claude
```

The marketplace add/install sequence and branch pinning follow the [official Claude Code marketplace documentation](https://code.claude.com/docs/en/plugins/host-marketplace). The Claude web marketplace installation was verified on 2026-10-10; Claude Code installation remains separately unverified. For the ZIP upload and local marketplace routes, build steps and recorded verification boundaries, see [Yeeflow for Claude](https://github.com/Yeeflow/app-builder-plugin/blob/stable/docs/claude-plugin.md).

For the Claude web/desktop **Add marketplace** repository flow, use `Yeeflow/app-builder-plugin` without a branch suffix. The default `main` branch includes both `.claude-plugin/marketplace.json` and the directory it references. The `#stable` command above is for Claude Code; do not assume the web form accepts CLI branch syntax. Repository access is required in each target account.

Complete Yeeflow OAuth through the selected host's MCP connection. Each host authenticates separately; do not copy credentials or tokens between hosts.

### Claude web and desktop: add the marketplace

1. Sign in to Claude and select the intended account or organization (for example, your Yeeflow Team).
2. Open **Customize → Plugins → Add → Add marketplace**.
3. Select or paste `https://github.com/Yeeflow/app-builder-plugin` and click **Sync**.
4. Use the repository URL without `#stable`. This web flow reads the default `main` branch; both `main` and `stable` contain the complete Claude package.
5. After synchronization completes, open **Discover**, find **Yeeflow** from `app-builder-plugin`, and click **Add**.
6. In **Yours**, open Yeeflow and confirm it is enabled and shows **1.20.2**, **31 skills**, and **1 connector** (`yeeflow_mcp`). Confirm host installation separately; this release's live multi-account checks used ChatGPT Personal.
7. Open its connector and complete the Yeeflow OAuth connection if requested. Use the intended Yeeflow account; Claude and other hosts authenticate separately.

### Update an existing marketplace installation

Open **Customize → Plugins → Add → Manage marketplaces**. For `app-builder-plugin`, open the action menu and choose **Check for updates**. Wait for synchronization, inspect any sync warnings, then check the installed plugin's version. Updating GitHub alone does not prove the installed plugin has updated.

The Claude plugin identifier changed from `yeeflow-app-builder` to `yeeflow`. If the old name remains installed, locate **Yeeflow** in Discover and add it; check Yours for stale or duplicate installations before testing. Avoid enabling both identities in the same test. Start a new conversation after an update; an existing conversation is not reliable evidence of the newly installed package.

### Use Yeeflow

Start a new conversation with:

```text
use yeeflow plugin to list all the workspaces
```

For application planning, try:

```text
Use the Yeeflow application builder skill to plan an asset management application. Do not create anything yet.
```

Select the workspace/application and approve the proposed scope before any write. A workspace-list result proves that read operation only, not application creation or full runtime acceptance. If a conversation rejects timestamp formatting, preserve the error and compare a fresh conversation; a fresh-session success does not establish that the original issue is resolved.

### Verified installation and icon limitation

On 2026-10-10, Chrome in the Renger / Yeeflow organization synchronized marketplace commit `b1bce89` and installed/enabled **Yeeflow 1.17.2**, with 27 skills and one connector. Yours showed one marketplace plugin named Yeeflow. This verifies installation and displayed metadata; no new live MCP or application runtime test was performed in that verification.

The package contains the official blue Yeeflow mark and declares `icon`. However, this Git marketplace importer reported that `icon` and `privacyPolicyUrl` were unrecognized and stripped them. The installed plugin therefore still displayed the default code glyph. These are [directory listing fields](https://code.claude.com/docs/en/plugins-reference#directory-listing-fields); their declaration does not prove support in every importer. Logo display in the public directory requires separate verification. The service privacy policy remains available at https://www.yeeflow.com/privacy.

## Install in Grok Bot and Cursor

Grok Bot uses Cursor's plugin system, so one Cursor-format package serves both. Until the marketplace listing is approved, add `https://github.com/Yeeflow/app-builder-plugin` as a Cursor team marketplace (or under **Customize** in the Cursor app), install **Yeeflow**, then in Grok Bot open **Connect apps**, choose **Authenticate** and sign in to Yeeflow. See [Grok Bot and Cursor build, testing and submission](docs/cursor-plugin.md).

## Collection generation rules

- Plan native Column width after binding actual fields and placing the Collection: give titles and narratives more space, keep choices and operations compact, and preserve readable widths in narrow cards.
- Use native Dynamic field Text length only for narrative content with an independent full-value route; keep titles and identifiers complete. Native tooltips do not guarantee full text.
- Prefer native properties over Custom CSS. Explicit column widths, text limits and full-value access can be provided in App Plan.

- Scope Button and Select CSS to the owning control; reuse CSS classes and keep CSS IDs unique.
- Enable row-menu auto positioning and apply readable foreground colors for known dark menus.
- Use actual single/multiple-choice values for Container/Text Dynamic styles, with independent border, background and text colors and a neutral fallback. Multi-choice requires verified storage and exact membership conditions.
- Default new ordinary Dashboard Collections to 10 records per page. Explicit page sizes win; existing configurations, selected-detail records, limited results and print layouts retain their semantics.

See the [native column width and density standard](docs/standards/native-collection-density-standard.md), [toolbar standard](docs/standards/collection-toolbar-style-standard.md) and [choice and pagination standard](docs/standards/dashboard-collection-choice-pagination-standard.md). Local generation checks do not establish runtime acceptance for every page or device.

## What Is Included

- `.agents/plugins/marketplace.json` for Codex marketplace installation.
- `.claude-plugin/marketplace.json` and `dist/yeeflow-claude-plugin` for Claude installation.
- `dist/yeeflow-app-builder-plugin` with bundled skills, plugin metadata, and `.mcp.json` hosted MCP configuration.
- `skills/` and `generated-skills/` source mirrors for ongoing development.
- `scripts/` and root development helpers for YAP/YAPK/YDL/YWF generation, inspection, validation, and package automation dry-runs.
- `schemas/yap-schema.json`, `schemas/yapk-schema.json`, and `schemas/yapk-schema-codex.json`.
- Sanitized docs, studies, standards, templates, examples, and historical notes.
- Hosted scoped MCP configuration; no standalone OAuth, REST/API, or credential-handling helpers.

## Key Workflows

Use the plugin to plan, incrementally build, generate, inspect, validate, and harden Yeeflow applications and packages. A normal requirement-to-live-application request defaults to the confirmation-gated MCP incremental path; package generation is an explicit delivery choice. The following list describes the 1.x tools and validation workflows. For Codex 2.0, see [Builder and Worker](#version-and-packages).

- Hosted Yeeflow MCP tools for App Builder, Operations, Admin and Service Portal through the unified `https://api.yeeflow.com/v1/mcp` endpoint, with OAuth negotiated by Codex and no credentials embedded in the Plugin.
- YAP/YAPK/YDL/YWF validators and wrapper helpers.
- Application plan conformance, navigation checks, runtime-binding lessons, and release hygiene.
- Generated-final YAPK hard gates for API-issued ID provenance, complete navigation runtime metadata, and App Plan resource completeness.
- Dashboard grid-table Collection hard gate for dashboard record-list wrapper structure, detail links, title/header metadata, and runtime/designer proof boundaries.
- UI/Summary/KPI runtime hard gates for page-by-page UI contracts, export-proven style shapes, Summary metadata, visible KPI evidence or labeled fallback, grid-table quality, and upgrade ListSetID/app identity stability.
- Supplier runtime/design fidelity gates and validation-layer proof gates for installed `ListSetID` runtime URL proof, design section/KPI/page chrome mapping, real Data Filter and Collection bindings, analytics/progress/Summary/KPI fidelity, canonical one-PNG-per-page design artifacts, and separated proof layers from schema validation through runtime browser proof and pixel comparison.
- Managed app connector design notes and safe example metadata.

## Safety Boundaries

Never commit tenant credentials, OAuth tokens, API keys, private tenant URLs, raw Yeeflow exports, decoded package payloads, generated runtime packages, screenshots, cert/key files, or local cache folders.

API work must use documented Yeeflow endpoints only. Do not guess paths, do not make arbitrary raw API calls, and do not run mutating/package operations without explicit confirmation. Stronger confirmation is required for package upload, import, install, upgrade, create, update, and delete operations.

Proof boundaries remain separate:

- Local validation is not import proof.
- API acceptance is not runtime proof.
- Runtime proof applies only to the exact tested scope.

## Yeeflow Access

All live Yeeflow operations use the unified hosted MCP service declared in the plugin. Authentication is negotiated by the service; the plugin has no local OAuth flow, REST CLI, API-key configuration, or workspace environment variables. Use `workspace_list` to inspect workspaces and the matching capability tool on the unified connection for every read or confirmed write. Do not paste credentials, tokens, cookies, or passwords into chat.

## Development Assets

The repository also contains the following development assets.

- root-level generation and inspection scripts restored from the legacy repo
- sanitized runtime study docs and normalized references
- plugin release hygiene and legacy release notes under `docs/legacy/`
- managed app connector design and `.app.example.json`
- safe examples and generated-folder guidance

Generated runtime packages and raw proof payloads remain excluded.

Release packaging and cache smoke must use tracked files as the source of truth. Do not package the raw working tree with ad hoc `zip dist/...` commands; use `git ls-files`-based packaging or an equivalent tracked-file manifest so untracked local artifacts cannot enter a release. Run `node scripts/test-repo-root-hygiene.mjs` before release packaging; it fails on tracked or untracked Finder/copy-style duplicates such as `name 2.md`, `name 3.json`, `name 4.mjs`, or `SKILL 2.md`.

## Repository and installation history

The previous repository was renamed from `Yeeflow/app-builder-codex-plugin` to `yeeflowsupport/app-builder-codex-plugin` when the personal account was renamed. It is retained as a historical source and was locked at the time of the organization copy. Use `Yeeflow/app-builder-plugin` for current development and the `stable` installation source above. See the [organization copy and merge record](https://github.com/Yeeflow/app-builder-plugin/blob/stable/docs/repository-copy-2026-10-10.md).

The earlier `Yeeflow/yeeflow-codex-plugins` repository used marketplace `yeeflow-internal`, plugin `yeeflow-builder`, and `dist/yeeflow-builder-plugin`. Current Codex packages use `yeeflow` / `yeeflow-app-builder` and `dist/yeeflow-app-builder-plugin`. Use the current identity for new installations.

Changing an installation source, publishing a GitHub Release and updating a store listing are separate steps. Historical release documents and already released package contents describe their original release source; this README documents the current organization repository.

## Host-specific builds

The Codex 2.0 marketplace loads the production MCP package from `dist/yeeflow-app-builder-plugin`. The [1.x archive profiles](docs/standards/plugin-host-build-profiles.md) describe the older direct MCP and registered App builds. Keep those builds separate from the 2.0 distribution.

Claude uses a separate builder and distribution. See [Claude build and installation testing](https://github.com/Yeeflow/app-builder-plugin/blob/stable/docs/claude-plugin.md). Grok Bot and Cursor use a third builder and distribution; see [docs/cursor-plugin.md](docs/cursor-plugin.md) and run `npm run test:cursor-plugin`. Shared Skill or MCP changes require validation for the affected hosts. GitHub package checks do not publish either package to a store.

## Development and release branches

Keep `main` as the default integration branch and `stable` as the validated installation channel. Start development from the latest `main` in a dedicated branch, push the reviewed changes, and merge through a PR into `main` after the required checks and acceptance. Promote `stable` by fast-forwarding it to the accepted `main` commit; do not publish unrelated changes directly to `stable`.

For a new package version, rebuild and validate the affected host distributions, use RC tags when needed, and document installation acceptance before creating a final tag and GitHub Release. Preserve existing release tags. Store submissions, installed-source migration and live tenant runtime acceptance remain separate operations.

## Document workflow skills (1.x)

Version 1.19.0 added three document/workflow specialists and six existing skill enhancements (31 skills total). See the [release notes](docs/releases/yeeflow-app-builder-v1.19.0.md) for scope and verification boundaries.
