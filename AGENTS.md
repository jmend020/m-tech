# mtS Repository Instructions

## Start Here

Before making substantial changes, read:

1. `mtS_PROJECT_CONTEXT.md`
2. `docs/engineering/CODE_QUALITY_PROTOCOL.md`
3. `docs/engineering/AGENT_COLLABORATION.md`

Treat these documents as shared project guidance. The actual repository state and explicit current instructions take precedence over stale documentation.

## General Development Rules

- Inspect the existing code, repository status, and relevant project instructions before modifying files.
- Follow the existing architecture, conventions, and design direction.
- Keep changes focused on the requested task.
- Avoid unnecessary dependencies, frameworks, abstractions, and unrelated refactoring.
- Preserve existing functionality unless a change is explicitly requested or required.
- Prioritize correctness, accessibility, responsiveness, security, privacy, performance, and maintainability.
- Do not invent project requirements, credentials, configuration, or test results.
- Never claim a test or validation passed unless it was actually run and passed.
- Preserve uncommitted user changes. Do not reset, force-push, delete branches, or discard work without explicit approval.
- Ask before destructive operations, major architectural changes, new paid services, or changes with significant ongoing costs.

## Adaptive Quality Enforcement

Apply the quality requirements proportionally to project complexity and risk, using the levels in `CODE_QUALITY_PROTOCOL.md`.

The level may increase when a feature introduces sensitive data, authentication, payments, external integrations, persistence, or other elevated risks.

The following are mandatory at every level:

- Do not knowingly introduce critical defects.
- Do not expose secrets, credentials, or sensitive data.
- Implement basic accessible interactions and semantic structure.
- Report test status accurately.
- Document material limitations and unresolved risks.

## Multi-Agent Collaboration

These instructions apply to Codex, GitHub Copilot, and any other coding agent or human contributor working on this repository.

- Read `AGENT_COLLABORATION.md` before coordinating work across multiple agents.
- Treat repository documentation and committed code as the shared source of truth; do not assume agents share chat history or private context.
- Establish clear task ownership and file boundaries before parallel work.
- Check `git status` and inspect the diff before editing and before handing off work.
- Do not overwrite another contributor's changes or silently resolve conflicting implementations.
- Report files changed, checks actually run, results, assumptions, and remaining work.
- Explain significant technical decisions and trade-offs.
- Keep learning explanations useful and proportional to the task.

## Project Context

If these instructions conflict with explicit current user instructions, follow the current instructions unless doing so would create a security, privacy, or destructive-operation risk. Clarify lasting changes and update the relevant documentation when appropriate.
