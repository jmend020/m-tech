# mtS Agent Collaboration Guide

**Version:** 1.0  
**Applies to:** Codex, GitHub Copilot, future coding agents, and human contributors.

## 1. Purpose

Define a safe, repeatable way for multiple coding agents and people to contribute to the same mtS project without relying on shared chat history or assuming that tools have identical capabilities.

This guide complements:
- `AGENTS.md` - repository-level instructions.
- `CODE_QUALITY_PROTOCOL.md` - quality, testing, and review standards.
- `mtS_PROJECT_CONTEXT.md` - mtS business, design, and project context.

## 2. Roles

### Project owner
- Sets priorities, requirements, and acceptance criteria.
- Assigns work and approves material scope changes.
- Retains final authority over merges, releases, deployments, costs, and destructive actions.
- Reviews the result and decides whether it is ready to ship.

### AURA (planning and advisory assistant)
- Helps clarify requirements and define implementation plans.
- Advises on architecture, trade-offs, and quality.
- Reviews code and test evidence when provided.
- Helps coordinate work and explain technical concepts.
- Does not assume that it can see another agent's workspace or unshared changes.

### Coding agents
Examples include Codex, GitHub Copilot, and other tools selected by the project owner.

They may:
- Inspect and explain code.
- Propose plans and implementation options.
- Implement assigned changes.
- Run available checks and tests.
- Review diffs and identify defects.
- Update documentation within the approved scope.

No specific agent is permanently assigned a role. The project owner may choose the best tool for each task.

## 3. Shared source of truth

Agents must not assume they share memory, prompts, local files, terminal state, or conversation history.

Use the following as the shared source of truth, in priority order:
1. Explicit current instructions from the project owner.
2. Current repository contents and version-control state.
3. `AGENTS.md` and referenced repository instructions.
4. Project context and engineering documentation.
5. Issue/task description and agreed acceptance criteria.
6. Handoff notes from another contributor.

If these sources conflict, surface the conflict and ask for clarification when it materially affects the implementation.

## 4. Task assignment

Before parallel work begins, define:
- Task objective and acceptance criteria.
- Assigned agent or human owner.
- Files or components in scope.
- Files or components explicitly out of scope.
- Dependencies and expected handoff.
- Whether the work is advisory, implementation, or review.

Prefer separate files or isolated branches for parallel tasks. Do not have multiple agents edit the same files concurrently unless the project owner has explicitly coordinated the work.

## 5. Safe operating procedure

Before editing:
1. Confirm repository and working directory.
2. Check current branch and `git status`.
3. Read relevant project instructions.
4. Inspect the code and existing diff.
5. Confirm the task scope and ownership.

During work:
- Keep changes focused.
- Do not overwrite uncommitted changes.
- Do not assume another agent's proposed code has been applied.
- Do not add dependencies or change architecture without justification.
- Record assumptions and decisions that affect other contributors.

Before handoff:
1. Inspect the final diff.
2. List files added, modified, and removed.
3. Run appropriate checks and report exact results.
4. Identify untested areas and remaining issues.
5. State whether changes are committed, uncommitted, or on a separate branch.
6. Provide enough context for another contributor to continue safely.

## 6. Review and integration

- Treat agent reviews as recommendations that require evaluation.
- Review actual diffs, not just generated summaries.
- Reconcile overlapping or contradictory changes before integration.
- Run relevant checks after changes are combined.
- Do not merge, push, deploy, or publish unless authorized.
- Preserve a clear record of accepted and deferred findings.

## 7. Standard handoff template

### Task
What was requested?

### Ownership
Which agent or person performed the work?

### Scope
What was in scope and what was intentionally left untouched?

### Files changed
List added, modified, and removed files.

### Implementation
Summarize what changed and important decisions.

### Validation
List checks with status:
- PASSED
- FAILED
- NOT RUN
- BLOCKED

Include commands or concise evidence where useful.

### Findings and limitations
List remaining defects, assumptions, risks, and follow-up work.

### Repository state
State branch and whether changes are committed or uncommitted.

### Next action
Identify the next decision or handoff needed.

## 8. Conflict handling

If two contributors make incompatible changes:
- Stop edits to the conflicting area.
- Compare the actual diffs and intended behavior.
- Identify which acceptance criteria and project constraints apply.
- Ask the project owner to decide when trade-offs are material.
- Reconcile the implementation.
- Re-run affected tests after integration.

Never resolve a conflict by silently discarding another contributor's work.

## 9. Security and approval boundaries

Always seek project-owner approval before:
- Destructive file, data, or infrastructure operations.
- Credential, authentication, authorization, or security architecture changes.
- Database migrations that may affect existing data.
- New paid services or significant recurring costs.
- Major framework or architectural changes.
- Merging, releasing, deploying, or publishing when not already authorized.

## 10. Guiding principle

Multiple agents may contribute, but the project must behave as one coordinated engineering effort.

The repository is the shared memory. The project owner sets direction. Every contributor is accountable for clear changes, honest verification, and safe handoffs.
