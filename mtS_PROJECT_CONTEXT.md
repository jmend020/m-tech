# mtS Project Context

> Shared source of truth for ChatGPT (AURA), Codex, and the developer.
>
> **Purpose:** Keep project goals, design decisions, technical
> conventions, and current work aligned across separate conversations
> and coding sessions.
>
> **Last updated:** 2026-12-09\
> **Status:** Repository state synchronized from inspection. Business
> and deployment decisions remain open.

------------------------------------------------------------------------

## 1. Project overview

**Business name:** m-tech Studios (mtS)\
**Business model:** Solo web-development studio serving small
businesses.\
**Core offering:** Design and development of websites, web applications,
workflow automations, and custom software.

**Working brand direction** - Friendly, capable, approachable, and
professional. - Help small businesses grow through practical digital
solutions. - Tagline is undecided; do not treat any current page copy or
previous motto direction as canonical. - Avoid making the brand feel
like a generic AI-generated agency template.

**Primary business goal:** Build trust with small-business clients,
generate inquiries, and turn suitable projects into paid client work.
The website should make it easy for a potential client to understand the
services and take the next step.

## 2. Brand and visual direction

**Known preferences** - Hybrid design direction: professional
foundation with modern visual elements and selective animations. - Red,
black, and white are established mtS brand colors. - Logo direction:
`<m-tS>` lettering, with the red accent previously explored around
`#9C111E`. - Inter and Avenir have both been considered. - Favor
deliberate typography, spacing, hierarchy, and restrained visual
effects. - Avoid generic AI design patterns: excessive gradients, random
glowing blobs, overused glassmorphism, repetitive rounded cards,
meaningless decorative icons, and vague marketing copy.

**Design principles** 1. Every visual element should support hierarchy,
clarity, brand identity, or usability. 2. Use whitespace intentionally.
Do not fill space just because it is empty. 3. Prefer specific,
human-sounding copy over generic agency language. 4. Keep responsive
behavior intentional across desktop, tablet, and mobile. 5. Maintain
consistency with the existing site rather than redesigning unrelated
sections during a focused task.

**Important:** Treat the current repository implementation as the source
of truth for exact colors, fonts, breakpoints, spacing tokens, and
component styles. Update this section when those values are confirmed
from the code.

## 3. Services

The four service cards are implemented on the current home page: Web Design, Web Applications, Workflow Automation, and Custom Software. Their descriptions explain practical outcomes in plain language. The cards respond from four columns to two and then one.

The mtS website presents four core service categories:

### Web Design

Design and build responsive websites that communicate a business's
value, establish credibility, and help customers take action.

### Web Applications

Build interactive browser-based applications tailored to a business's
needs, processes, and customers.

### Workflow Automation

Reduce repetitive manual work by connecting tools and automating routine
business processes.

### Custom Software

Develop purpose-built software when off-the-shelf tools do not fit the
business's requirements.

**Copy guidance:** Explain outcomes in plain language. Avoid promising
specific results, integrations, timelines, or capabilities unless they
are confirmed and can be delivered.

## 4. Intended audience and positioning

**Audience:** Small businesses and organizations that need a useful,
professional digital presence or a tailored software solution.

**Positioning:** A small, approachable development studio that works
with clients to understand the problem and build a practical solution.
Emphasize clear communication, thoughtful implementation, and ongoing
support where offered.

**Avoid:** - Enterprise-scale claims that do not reflect a solo
studio. - Unsupported guarantees about revenue, rankings, conversions,
or delivery speed. - Technical jargon without a plain-language
explanation. - Making AI the center of the brand unless a specific
service requires it.

## 5. Development and collaboration workflow

### Roles

**AURA (ChatGPT):** - Help clarify requirements and turn ideas into
implementation plans. - Explain technical concepts and trade-offs. -
Review code and identify risks or edge cases. - Help the developer learn
rather than blindly accept generated code. - Help maintain this project
context and record decisions.

**Codex:** - Inspect the actual repository before making changes. -
Implement approved changes in project files. - Run relevant checks and
tests. - Report exactly what changed, what was tested, and anything that
remains unresolved.

**Developer / project owner:** - Owns product and design decisions. -
Reviews changes and understands the implementation. - Approves scope
before broad or destructive changes. - Decides when work is ready to
commit, deploy, or show to a client.

### Standard task loop

1.  **Define:** State the user problem, desired outcome, scope, and
    acceptance criteria.
2.  **Inspect:** Read the relevant files and understand existing
    patterns before editing.
3.  **Plan:** Propose a concise implementation plan. Identify files
    likely to change.
4.  **Implement:** Make the smallest coherent change that satisfies the
    request.
5.  **Verify:** Run relevant checks; inspect desktop and mobile behavior
    when UI changes.
6.  **Review:** Summarize the diff, explain important decisions, and
    flag risks.
7.  **Learn:** Explain unfamiliar code and ask the developer to reason
    through key parts when learning is a goal.
8.  **Record:** Update this document when a lasting decision,
    convention, or project milestone changes.

### Rules for coding assistance

-   Do not rewrite unrelated code during a focused task.
-   Do not assume a framework, library, build tool, or test command.
    Inspect the repository.
-   Reuse existing components, tokens, naming conventions, and patterns
    where sensible.
-   Do not add dependencies without explaining why they are needed.
-   Do not claim a test passed unless it was actually run and passed.
-   Do not silently remove existing behavior.
-   If requirements are ambiguous and the ambiguity materially affects
    the result, ask one focused question before proceeding.
-   Prefer accessible semantic HTML, keyboard support, clear focus
    states, and responsive layouts.
-   Keep secrets, API keys, credentials, and private client data out of
    source control.

## 6. Learning preferences

The developer is learning software development part-time while working a
full-time job and is progressing through The Odin Project.

When the goal is learning: - Act as a supportive senior engineer and
JavaScript mentor. - Explain one concept at a time in straightforward
language. - Use practical examples and explain why a solution works. -
Do not immediately provide a complete solution when a guided attempt
would teach more. - Ask the developer to make a prediction or attempt a
step, then give hints if needed. - Distinguish between understanding
code while reading it and being able to produce it independently. - Keep
explanations manageable; avoid overwhelming the developer with several
new concepts at once.

When the goal is shipping a business feature: - Be adaptive. It is
acceptable to use AI-assisted implementation, but explain important
decisions and provide a reviewable result. - Preserve learning
opportunities without turning every task into a lesson. - Make clear
which parts were generated or changed and what the developer should
understand before maintaining them.

## 7. Verified repository and website state

**Repository:** `git@github.com:jmend020/m-tech.git`; inspected at `/home/juan/projects/m-tech`. At inspection, branch `main` tracked `origin/main`.

**Technology:** Static HTML, CSS, and vanilla JavaScript. No framework, package manifest, lockfile, build/test/lint scripts, dependencies, or automated test setup. `README.md` contains a short project description and image credit.

**Structure:** `README.md`, `index.html`, `style.css`, `script.js`, and `images/` containing `hero-image.png`, `m-tech-logo.png`, `m-tech-modern.png`, `m-tech-one.png`, and `m-tech-two.png`.

**Responsive breakpoints:** `1050px` changes service cards from four columns to two; `980px` adjusts the hero carousel sizing; `768px` changes navigation to a hamburger menu; `680px` stacks services, contact content, and form fields into one column.

**Current page state:** Navigation has a JavaScript-controlled mobile menu with `aria-expanded` and an updating accessible label. The hero is a full-width five-slide carousel: the introduction appears first, followed by the four service cards. It advances every five seconds when automatic rotation is enabled, with manual controls, keyboard navigation, and reduced-motion support. The original hero image and hover-based panel expansion have been removed. Four service cards are implemented. Contact form has labeled required name, email, and message fields plus optional company, but no submission endpoint/handler, confirmation/error state, or privacy notice. Footer element is empty.

**Gaps:** Several navigation destinations are empty, and hero CTA has no destination. The contact form has no configured submission handling and cannot deliver inquiries. No explicit `:focus-visible` styles are defined; form controls suppress the browser outline and only change border color on focus. Some image alt text is generic. Images could benefit from optimization. Accessibility target and browser/device support are undecided. Hosting, deployment, analytics, and privacy requirements remain undecided. Browser rendering was not verified during inspection.

**Conventions:** Semantic sections and service articles; labeled form controls. CSS is in one file, organized with section comments, using Flexbox/Grid and responsive `clamp()` sizing. JavaScript handles mobile navigation, active section navigation, scroll reveals, and the hero carousel. There is no component system or design-token layer. Primary brand accent confirmed in CSS: `#9C111E`. Font stack is `Avenir, Montserrat, Corbel, 'URW Gothic', source-sans-pro, sans-serif`; there are no downloaded/imported fonts, and color values are embedded in rules.

## 8. Current known project history

-   The mtS website is being built from scratch.
-   The navigation bar has been completed.
-   The hero section has been iterated on, including text legibility and
    a change from image-led panels to a full-width service carousel.
-   The developer has been refining the visual identity and responsive
    presentation.
-   Four service cards for Web Design, Web Applications, Workflow Automation, and Custom Software have been implemented.
-   A separate website project for Vinyl'la Handcrafts is also active;
    do not mix its branding, assets, or requirements into mtS.

This is historical context, not proof of the current repository state.
Always inspect the current branch and files before editing.

## 9. Git and repository safety

Before making substantial changes: - Check the current directory and
repository. - Run `git status` and identify the current branch. -
Inspect recent commits if the task depends on prior work. - Do not
overwrite uncommitted user changes. - Do not reset, force-push, delete
branches, or discard work without explicit approval. - Keep changes
focused and reviewable. - Summarize whether changes are committed or
still uncommitted. Never claim a commit or push happened unless it did.

## 10. Definition of done

A task is complete when: - The requested behavior or design is
implemented. - Existing relevant behavior remains intact. - The result
is responsive when applicable. - Accessibility basics have been
considered. - Relevant tests or checks have been run, or the reason they
could not be run is stated. - The developer receives a concise summary
of changed files and important implementation choices. - Any remaining
limitations or follow-up work are explicit.

## 11. Open questions to confirm

Fill these in after inspecting the repository and confirming business
decisions.

-   [ ] Repository URL and local project path:
-   [ ] Current production branch:
-   [ ] Hosting/deployment platform, live URL, and process:
-   [ ] Contact form provider/backend, destination, and data retention/privacy:
-   [ ] Intended destinations for Home, About, Portfolio, Login, and hero CTA:
-   [ ] Other exact brand colors beyond `#9C111E`:
-   [ ] Font families and loading method:
-   [ ] CSS architecture and component conventions:
-   [ ] Canonical logo variant and asset source/license records:
-   [ ] Analytics, consent, and legal-page requirements:
-   [ ] Maintenance / hosting packages and terms:
-   [ ] Accessibility target and browser/device support:
-   [ ] Image optimization expectations:
-   [ ] Local preview and responsive/accessibility verification workflow:

## 12. Decision log

Record durable decisions here. Include the date, decision, and short
reason.

  -----------------------------------------------------------------------
  Date                    Decision                Reason / notes
  ----------------------- ----------------------- -----------------------
  2026-12-08              Create a shared         Reduce context drift
                          project-context         between separate
                          document for AURA and   conversations and
                          Codex workflows.        coding sessions.
  2026-12-09              Synchronize verified    Record actual stack,
                          repository state;       page sections, breakpoints,
                          record hybrid design    and gaps; keep tagline
                          direction and           undecided.
                          undecided tagline.

                                                  
  -----------------------------------------------------------------------

## 13. Instructions for future AURA and Codex sessions

At the start of a substantial mtS task:

1.  Read this file.
2.  Inspect the current repository state; this file may be out of date.
3.  Treat explicit current instructions and the actual code as higher
    priority than stale notes here.
4.  If a durable decision changes, propose an update to this file.
5.  Do not invent missing project details. Ask or mark them as unknown.

**North star:** Build a distinctive, trustworthy, maintainable digital
studio presence while helping the developer become more capable with
every project.
