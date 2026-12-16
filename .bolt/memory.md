# Project memory

## Product intent & audience

- Personal portfolio for Saif Hadded, DevOps & Cloud Engineer, rebuilt as "Engineering the Invisible Infrastructure".
- Primary audience: recruiters and international engineering teams; must communicate identity, skills, problem-solving and value within ~10 seconds.
- Sections: hero, engineering impact, about, experience timeline (Lotel Partners highlighted), projects as case studies, platform-layer expertise, interactive "From Commit to Production" signature section, principles, certifications, contact.

## Brand personality & voice

- Editorial, precise, engineering-credible; no "AI-generated" aesthetics.
- Voice: personal, philosophical about platform engineering; emphasizes responsibilities and outcomes over tool lists.
- Strict authenticity rule: never invent metrics, projects, or portraits; exclude sensitive/secret employer infrastructure details.

## Visual design & UX direction

- Dark ink palette (#090D12) with sky-blue cloud accent and emerald operational accent; Inter + JetBrains Mono typography.
- Explicitly banned: purple/blue gradients, neon glows, glassmorphism, typewriter effects, generic stock photos, emoji decorations.
- Large editorial compositions (alternating layouts, thin separators, big typographic metrics) preferred over grids of small cards.
- Custom SVG diagrams for infrastructure visuals (hero deployment flow, project architectures) labeled as conceptual illustrations, not real-time monitoring.
- Signature interactive: "From Commit to Production" — 9 pipeline stages with hover/click/arrow-key explanations; must be responsive and keyboard-accessible.
- Discreet animations: reveal-on-scroll, animated dashed flow lines, precise hover states, theme transitions; respect `prefers-reduced-motion`.
- Standards: mobile-first responsive, WCAG 2.2 AA, semantic HTML, SEO + Open Graph + Person structured data, lazy loading, no horizontal overflow, Lighthouse >95 target.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Real content retained: GitHub (github.com/Saif-hadd), LinkedIn, email, CV PDF, real portrait, Lotel Partners + earlier roles, existing project repos.
- Impact metrics limited to confirmed ones: 50+ AWS resources, 20+ modules, 40% faster deployments, 3 environments.
- Two generic demo projects (DALL-E Studio, FitTrack) excluded from case studies — not in requested domains; candidate for re-adding on request.
- Shared building blocks created: reveal-on-scroll hook, section header component, profile/social data module.
- SEO/OG/Person structured data implemented in page head.
- Execution per user's 9-phase plan (audit → design system → sections → visualizations → a11y → perf/SEO → tests → fixes), full implementation not mockups.

## Open questions & assumptions

- Actual rendering at desktop/tablet/mobile unverified in-tool; awaiting user visual check for spacing/layout adjustments.
- User may want the two excluded demo projects re-added.
- Location/availability in hero depends on whether such info exists in existing content (not yet confirmed).
- Lighthouse scores to be measured in practice after deployment.