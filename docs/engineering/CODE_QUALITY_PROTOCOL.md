# mtS Code Quality & Review Protocol

**Version:** 1.1  
**Organization:** m-tech Studios  
**Status:** Proposed standard  
**Applies to:** mtS-owned projects and client work where this standard is adopted.

## 1. Purpose

Establish a consistent, tool-agnostic standard for developing, testing, reviewing, and maintaining software produced under m-tech Studios.

The protocol applies regardless of whether work is performed by a human developer, Codex, GitHub Copilot, or another approved coding agent.

The goal is not to impose heavyweight processes on every project. Quality controls must scale with project complexity, user impact, and risk while preserving a reliable minimum baseline.

## 2. Core principles

- Correctness before convenience.
- Simplicity before unnecessary complexity.
- Accessibility is part of implementation, not optional polish.
- Responsive behavior is part of implementation when the product has a visual interface.
- Security and privacy are considered from the beginning.
- Existing architecture and conventions are respected unless there is a justified reason to change them.
- Changes should be focused, reviewable, and explainable.
- Verification claims must reflect checks that were actually performed.
- Project-specific requirements may add to this standard but must not silently weaken its universal minimums.

## 3. Adaptive enforcement levels

Choose the lightest level that adequately manages the project's complexity and risk. Reassess when scope changes. A project can use a higher level for a high-risk feature without upgrading every part of the project.

### Level 1: Simple static websites and low-risk prototypes

Typical scope: informational pages, basic responsive layouts, limited client-side interaction, no sensitive data processing.

Expected controls:
- Inspect semantic HTML and validate markup where practical.
- Check CSS and JavaScript for obvious errors.
- Manually verify primary interactions.
- Inspect mobile, tablet, and desktop layouts.
- Check keyboard access, visible focus, labels, and basic contrast.
- Review assets for reasonable size and loading behavior.
- Clearly identify nonfunctional placeholders.

### Level 2: Interactive websites

Typical scope: richer client-side interactions, forms, carousels, menus, filtering, or third-party integrations.

Expected controls:
- Level 1 controls.
- Automated linting or static analysis where appropriate.
- Browser testing of primary user journeys.
- Accessibility checks using an appropriate tool, such as axe-core.
- Regression checks for affected functionality.
- Form validation, error, success, and failure-state checks.
- Performance inspection using an appropriate tool, such as Lighthouse.

### Level 3: Web applications

Typical scope: application state, user accounts, APIs, persistence, business workflows, or user-generated data.

Expected controls:
- Level 2 controls.
- Unit and integration tests for important logic.
- End-to-end tests for critical user journeys.
- Server-side validation and authorization where applicable.
- API, database, and error-handling tests.
- Dependency and security review.
- Data handling, privacy, and access-control review.
- Documented environment and configuration requirements.

### Level 4: Production-critical or high-risk systems

Typical scope: payments, sensitive personal information, business-critical operations, regulated workflows, or systems with significant availability requirements.

Expected controls:
- Level 3 controls.
- Threat modeling or a documented security risk assessment.
- Strong access-control and secrets-management review.
- Monitoring, logging, alerting, and incident considerations.
- Backup, recovery, and rollback planning where applicable.
- Deployment and production-readiness checks.
- More extensive automated regression coverage.
- Human review and explicit owner approval for high-impact changes.

### Risk-based escalation

Regardless of the project's baseline level, elevate the review for features involving:
- Authentication, authorization, or account recovery.
- Payments, financial transactions, or billing.
- Sensitive or personal information.
- File uploads or user-provided content.
- External APIs, webhooks, or privileged integrations.
- Database migrations, deletion, or irreversible data changes.
- Infrastructure, deployment, permissions, or secrets.

## 4. Universal minimum requirements

At every level:

- Do not knowingly introduce critical defects.
- Do not expose credentials, API keys, tokens, or private client data.
- Use semantic structure and provide basic accessible interactions.
- Validate and safely handle user input appropriate to the feature.
- Preserve existing behavior unless a change is intended.
- Report tests and checks accurately.
- Document known limitations, assumptions, and unresolved risks.
- Obtain approval before destructive operations or materially risky changes.

## 5. Severity classification

| Priority | Meaning | Expected response |
|---|---|---|
| P0 - Critical | Severe security, privacy, data-integrity, or system failure | Stop affected work; notify the project owner and resolve before release |
| P1 - High | Major feature failure, serious regression, or high-impact vulnerability | Resolve before merge or release |
| P2 - Medium | Meaningful functional, accessibility, usability, or quality issue | Resolve within scope or explicitly document and obtain acceptance |
| P3 - Low | Minor defect, maintainability concern, or improvement | Record and prioritize appropriately |
| P4 - Informational | Optional suggestion or alternative | No action required unless useful |

Severity should reflect actual impact and likelihood, not the amount of code changed or an agent's confidence.

## 6. Standard development lifecycle

1. **Understand:** Read applicable project instructions, inspect the repository and working-tree status, and identify relevant implementation patterns.
2. **Plan:** Define the user need, intended behavior, acceptance criteria, affected files, dependencies, and risks.
3. **Implement:** Make the smallest coherent change that satisfies the approved scope.
4. **Validate:** Run checks appropriate to the project's enforcement level and the changed functionality.
5. **Review:** Inspect the diff for defects, regressions, security concerns, accessibility issues, and unnecessary complexity.
6. **Report:** Summarize changes, checks, results, remaining issues, and important technical decisions.

For small, low-risk changes, these steps may be lightweight and combined. They must not be skipped when the risk warrants them.

## 7. Quality review areas

### Functionality and reliability
- Verify the acceptance criteria and expected behavior.
- Consider empty, invalid, boundary, and unexpected inputs.
- Check error, loading, empty, success, and failure states where relevant.
- Inspect event handling, state transitions, and navigation.
- Check for regressions in nearby or dependent functionality.

### Accessibility
- Use semantic HTML and appropriate labels.
- Support keyboard operation for interactive controls.
- Provide visible and understandable focus states.
- Use ARIA only when needed and ensure state/labels remain accurate.
- Consider contrast, text resizing, and reduced-motion preferences.
- Test with automated tools and manual keyboard inspection when appropriate.

### Responsive design
- Inspect relevant mobile, tablet, and desktop viewport sizes.
- Check overflow, clipping, spacing, typography, and layout transitions.
- Verify menus, forms, and interactive controls on touch devices.
- Do not assume that a layout is responsive solely because media queries exist.

### Performance
- Optimize image and media assets appropriately.
- Avoid unnecessary JavaScript work and dependencies.
- Consider loading behavior, layout shifts, and rendering costs.
- Use performance tooling when the project level or change warrants it.

### Security and privacy
- Keep secrets out of source code, logs, client bundles, and version control.
- Validate untrusted input at the appropriate trust boundary; client-side validation does not replace server-side validation.
- Avoid unsafe DOM insertion and injection-prone patterns.
- Review external links, dependencies, APIs, uploads, and integrations.
- Apply authentication and authorization on trusted server-side systems where applicable.
- Collect and retain only data the feature needs.

### Maintainability
- Follow existing naming, formatting, and architectural conventions.
- Avoid unnecessary abstraction, duplication, and complexity.
- Remove temporary debugging code and unused additions.
- Update relevant documentation and examples.
- Keep changes focused and make assumptions explicit.

## 8. Testing and validation

Use tools appropriate to the stack; do not install every tool by default.

Possible tools include:
- W3C Nu HTML Checker for HTML.
- W3C CSS Validator for CSS.
- ESLint for JavaScript.
- Playwright for browser and end-to-end testing.
- axe-core for accessibility checks.
- Lighthouse for performance and quality inspection.
- Stack-specific unit, integration, security, and dependency tools.

Before selecting a tool, inspect the repository for existing scripts, dependencies, and conventions. Explain the reason before introducing a new dependency or test framework.

### Test status vocabulary

- **PASSED:** The check was executed and passed.
- **FAILED:** The check was executed and failed.
- **NOT RUN:** The check was not executed.
- **BLOCKED:** The check could not be executed; state the reason.

A code review, static inspection, or visual guess must not be represented as an executed browser test. Do not claim a viewport, browser, device, integration, or accessibility test was performed unless it actually was.

## 9. Change and repository safety

- Inspect `git status`, current branch, and relevant diffs before substantial work.
- Preserve uncommitted changes belonging to the project owner or another contributor.
- Do not reset, force-push, delete branches, discard changes, or run destructive commands without explicit approval.
- Do not modify unrelated files during focused work.
- Explain and seek approval for major architectural changes, new paid services, significant recurring costs, or infrastructure/security changes.
- Do not commit or publish changes unless explicitly authorized by the project owner.

## 10. Multi-agent compatibility

This protocol applies equally to Codex, GitHub Copilot, and future coding agents.

- Agents must read the repository's `AGENTS.md` and any referenced project instructions.
- Agents must not assume shared memory, conversation history, or access to another agent's workspace.
- Repository files, issue descriptions, and version control are the shared source of truth.
- Parallel work requires explicit task ownership and non-overlapping file boundaries where possible.
- Agents must inspect the working tree before editing and before handing off work.
- Conflicting changes must be surfaced and reconciled, not silently overwritten.
- Agent-generated reviews are useful input, not automatic approval.
- A human project owner retains final approval for merges, releases, and consequential decisions.

See `AGENT_COLLABORATION.md` for coordination and handoff rules.

## 11. Definition of Done

A change is complete when:
- Its acceptance criteria are met.
- Relevant implementation changes have been reviewed.
- Appropriate checks for the project's level and feature risk have been run.
- No unresolved P0 or P1 issues remain.
- Any accepted P2/P3 issues and limitations are documented.
- Relevant documentation is updated.
- The final report accurately describes what changed and what was verified.

A task may be reported as **partially complete** or **blocked** when these conditions are not met. Do not label incomplete work as done.

## 12. Required completion report

**Summary**
- What changed and why.

**Files changed**
- List files added, modified, or removed.

**Validation**
- Each check run and its PASSED / FAILED / NOT RUN / BLOCKED status.

**Findings**
- Remaining bugs, risks, limitations, and severity.

**Technical decisions**
- Significant choices, alternatives, and trade-offs.

**Learning notes**
- Concepts the project owner should understand to maintain the change.

**Final status**
- Complete, partially complete, or blocked.

## 13. Project-specific extensions

Projects may add requirements for their stack, client, industry, deployment, or data sensitivity. Record those additions in project documentation.

Project-specific instructions may increase the enforcement level or add controls. They must not silently weaken the universal minimum requirements.

When instructions conflict or a material requirement is ambiguous, pause and ask the project owner for clarification.
