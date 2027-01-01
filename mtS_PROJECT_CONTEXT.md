# mtS Project Context

> Shared source of truth for AURA, the project owner, and all approved coding agents.
>
> **Purpose:** Keep project goals, brand identity, technical conventions, development workflow, and durable decisions aligned across separate conversations and coding sessions.
>
> **Last updated:** 2026-12-31
> **Status:** Existing project context retained; multi-agent collaboration and adaptive quality standards added.

---

## 1. Project overview

**Business name:** m-tech Studios (mtS)  
**Business model:** Solo web-development studio serving small businesses.  
**Core offering:** Design and development of websites, web applications, workflow automations, and custom software.

### Working brand direction
- Friendly, capable, approachable, and professional.
- Help small businesses grow through practical digital solutions.
- Tagline remains undecided; do not treat current page copy or previous motto directions as canonical.
- Avoid making the brand feel like a generic AI-generated agency template.

**Primary business goal:** Build trust with small-business clients, generate inquiries, and turn suitable projects into paid client work. The website should make it easy for a potential client to understand the services and take the next step.

## 2. Brand and visual direction

### Known preferences
- Hybrid design direction: professional foundation with modern visual elements and selective animations.
- Red, black, and white are established mtS brand colors.
- Logo direction: `<m-tS>` lettering, with the red accent previously explored around `#9C111E`.
- Inter and Avenir have both been considered.
- Favor deliberate typography, spacing, hierarchy, and restrained visual effects.
- Avoid generic AI design patterns: excessive gradients, random glowing blobs, overused glassmorphism, repetitive rounded cards, meaningless decorative icons, and vague marketing copy.

### Design principles
1. Every visual element should support hierarchy, clarity, brand identity, or usability.
2. Use whitespace intentionally. Do not fill space just because it is empty.
3. Prefer specific, human-sounding copy over generic agency language.
4. Keep responsive behavior intentional across desktop, tablet, and mobile.
5. Maintain consistency with the existing site rather than redesigning unrelated sections during a focused task.

**Important:** Treat the current repository implementation as the source of truth for exact colors, fonts, breakpoints, spacing tokens, and component styles. Update this section when those values are confirmed from the code.

## 3. Services

The mtS website presents five core service categories:

### Web Design
Design and build responsive websites that communicate a business's value, establish credibility, and help customers take action.

### Web Applications
Build interactive browser-based applications tailored to a business's needs, processes, and customers.

### Workflow Automation
Reduce repetitive manual work by connecting tools and automating routine business processes.

### Custom Software
Develop purpose-built software when off-the-shelf tools do not fit the business's requirements.

### Custom PC Builds
Build custom PCs designed around how clients work, create, or play.

**Copy guidance:** Explain outcomes in plain language. Avoid promising specific results, integrations, timelines, or capabilities unless they are confirmed and can be delivered.

## 4. Intended audience and positioning

**Audience:** Small businesses and organizations that need a useful, professional digital presence or a tailored software solution.

**Positioning:** A small, approachable development studio that works with clients to understand the problem and build a practical solution. Emphasize clear communication, thoughtful implementation, and ongoing support where offered.

Avoid:
- Enterprise-scale claims that do not reflect a solo studio.
- Unsupported guarantees about revenue, rankings, conversions, or delivery speed.
- Technical jargon without a plain-language explanation.
- Making AI the center of the brand unless a specific service requires it.

## 5. Development and collaboration workflow

### Roles

**Project owner / developer**
- Owns product direction, requirements, priorities, and final decisions.
- Approves significant scope, architecture, security, cost, and deployment decisions.
- Reviews changes and understands the implementation.
- Decides when work is ready to commit, deploy, or show to a client.

**AURA (ChatGPT)**
- Helps clarify requirements and turn ideas into implementation plans.
- Explains technical concepts and trade-offs.
- Reviews code and identifies risks or edge cases.
- Helps coordinate multi-agent work using shared repository context.
- Helps the developer learn rather than blindly accept generated code.
- Helps maintain this project context and record decisions.
- Does not assume access to another agent's private workspace or conversation history.

**Coding agents**
- Includes Codex, GitHub Copilot, and any future coding agents selected by the project owner.
- Inspect the actual repository before making changes.
- Implement assigned and approved changes.
- Run relevant checks and tests.
- Report exactly what changed, what was tested, and what remains unresolved.
- Follow `AGENTS.md`, the Code Quality & Review Protocol, and the Agent Collaboration Guide.

No coding agent is permanently preferred or assigned exclusive ownership. The project owner may select tools according to the task.

### Shared source of truth

Agents must not assume shared chat history, memory, local files, or terminal state.

Use, in order:
1. Explicit current instructions from the project owner.
2. Current repository contents and version-control state.
3. `AGENTS.md` and referenced repository instructions.
4. `docs/engineering/CODE_QUALITY_PROTOCOL.md`.
5. `docs/engineering/AGENT_COLLABORATION.md`.
6. This project context and agreed task/acceptance criteria.

If material conflicts exist, surface them rather than guessing.

### Standard task loop

1. **Define:** State the user problem, desired outcome, scope, and acceptance criteria.
2. **Inspect:** Read instructions, inspect relevant files, and check repository status.
3. **Plan:** Propose a concise implementation plan and identify likely file changes.
4. **Implement:** Make the smallest coherent change that satisfies the request.
5. **Verify:** Run relevant checks; inspect desktop and mobile behavior when UI changes.
6. **Review:** Summarize the diff, explain important decisions, and flag risks.
7. **Learn:** Explain unfamiliar code and ask the developer to reason through key parts when learning is a goal.
8. **Record:** Update this document when a lasting decision, convention, or project milestone changes.

### Multi-agent coordination
- Assign clear responsibilities before parallel implementation.
- Prefer non-overlapping file ownership.
- Check `git status` and inspect diffs before editing and handing off.
- Do not overwrite another contributor's work.
- Reconcile conflicting implementations before integration.
- Review actual diffs, not only agent-generated summaries.
- Re-run relevant checks after combining changes.
- Do not merge, push, deploy, or publish without authorization.

## 6. Adaptive code quality and review

The mtS Code Quality & Review Protocol uses adaptive enforcement. Apply the lightest level that adequately manages project complexity and risk, and raise the level for sensitive or high-impact features.

- **Level 1:** Simple static websites and low-risk prototypes.
- **Level 2:** Interactive websites.
- **Level 3:** Web applications.
- **Level 4:** Production-critical or high-risk systems.

Security, privacy, basic accessibility, honest test reporting, and safe handling of user data remain baseline requirements at every level.

See `docs/engineering/CODE_QUALITY_PROTOCOL.md` for the complete standard and `docs/engineering/AGENT_COLLABORATION.md` for agent coordination.

## 7. Learning preferences

The developer is learning software development part-time while working a full-time job and is progressing through The Odin Project.

When the goal is learning:
- Act as a supportive senior engineer and JavaScript mentor.
- Explain one concept at a time in straightforward language.
- Use practical examples and explain why a solution works.
- Do not immediately provide a complete solution when a guided attempt would teach more.
- Ask the developer to make a prediction or attempt a step, then give hints if needed.
- Distinguish between understanding code while reading it and being able to produce it independently.
- Keep explanations manageable; avoid overwhelming the developer with several new concepts at once.

When the goal is shipping a business feature:
- Be adaptive. AI-assisted implementation is acceptable, but important decisions must be explained and the result must be reviewable.
- Preserve learning opportunities without turning every task into a lesson.
- Make clear which parts were generated or changed and what the developer should understand before maintaining them.

## 8. Verified repository and website state

**Repository:** `https://github.com/jmend020/m-tech`

The following technical snapshot was recorded in the previous project-context revision and must be re-verified before relying on it:
- Technology was recorded as static HTML, CSS, and vanilla JavaScript.
- The repository was recorded as having `README.md`, `index.html`, `style.css`, `script.js`, `images/`, `AGENTS.md`, and this project context.
- No framework, package manifest, lockfile, build/test/lint scripts, dependencies, or automated test setup were recorded at that inspection.
- Earlier known gaps included incomplete navigation destinations, an unconfigured contact form, image optimization opportunities, and deployment/privacy decisions.

This is a historical snapshot, not proof of the current repository state. Always inspect the current branch and files before editing or reporting status.

## 9. Git and repository safety

Before substantial changes:
- Check the current directory and repository.
- Run `git status` and identify the current branch.
- Inspect recent commits if the task depends on prior work.
- Do not overwrite uncommitted user changes.
- Do not reset, force-push, delete branches, or discard work without explicit approval.
- Keep changes focused and reviewable.
- Summarize whether changes are committed or still uncommitted.
- Never claim a commit or push happened unless it did.

## 10. Definition of done

A task is complete when:
- The requested behavior or design is implemented.
- Acceptance criteria are satisfied.
- Existing relevant behavior remains intact.
- The result is responsive when applicable.
- Accessibility and security basics have been considered.
- Appropriate tests or checks have been run, or the reason they could not be run is stated.
- No unresolved P0 or P1 issue remains.
- The developer receives a concise summary of changed files and important implementation choices.
- Remaining limitations or follow-up work are explicit.

## 11. Open questions to confirm

Fill these in after inspecting the repository and confirming business decisions.
- [ ] Hosting/deployment platform, live URL, and process.
- [ ] Contact form provider/backend, destination, and data retention/privacy.
- [ ] Intended destinations for navigation and primary calls to action.
- [ ] Other exact brand colors beyond `#9C111E`.
- [ ] Font families and loading method.
- [ ] CSS architecture and component conventions.
- [ ] Canonical logo variant and asset source/license records.
- [ ] Analytics, consent, and legal-page requirements.
- [ ] Maintenance / hosting packages and terms.
- [ ] Accessibility target and browser/device support.
- [ ] Image optimization expectations.
- [ ] Local preview and responsive/accessibility verification workflow.

## 12. Decision log

Record durable decisions here. Include the date, decision, and short reason.

| Date | Decision | Reason / notes |
|---|---|---|
| 2026-12-08 | Create shared project-context document | Reduce context drift between separate conversations and coding sessions. |
| 2026-12-09 | Synchronize verified repository state and record design direction | Record actual stack, page sections, breakpoints, and open decisions. |
| 2026-12-31 | Adopt adaptive code quality enforcement | Scale checks to project complexity and risk without imposing unnecessary process on small projects. |
| 2026-12-31 | Make the engineering protocol coding-agent agnostic | Support Codex, GitHub Copilot, and future agents under one shared standard. |

## 13. Instructions for future AURA and coding-agent sessions

At the start of a substantial mtS task:
1. Read `AGENTS.md`.
2. Read this file and the relevant engineering documents.
3. Inspect the current repository state; documentation may be out of date.
4. Treat explicit current instructions and actual code as higher priority than stale notes.
5. If a durable decision changes, propose an update to the relevant document.
6. Do not invent missing project details. Ask or mark them as unknown.

**North star:** Build a distinctive, trustworthy, maintainable digital studio while helping the developer become more capable with every project.
