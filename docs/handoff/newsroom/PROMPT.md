# Prompt for Claude Code

Paste this into Claude Code from the root of `ana-design-system`, after copying this folder to `docs/handoff/newsroom/`.

---

Read `docs/handoff/newsroom/HANDOFF.md` first, then `review/gap-review.md`, then the four files in `mockups/`. The mockups are reference markup only: they won't run outside the Claude Design canvas, and their inline hex values map to tokens via the table in HANDOFF.md.

Build the newsroom templates in this repo:

1. Before writing code, list which existing components you'll reuse, which you'll extend and which are new, and check that against the "Component map" in HANDOFF.md. Show me that plan and wait for my OK.
2. Build or extend the components: News Card (featured, standard and compact sizes, plus the org band), Media Contact, the long-form article body, the boilerplate block, the share row and link filter chips. Use tokens only, no raw hex. Add the org color mapping as component tokens.
3. Document each new or changed component on the reference site in the existing format (When to use, Anatomy, Example).
4. Add News Listing, News Article and Newsroom Landing to the template library. Build Landing as one template with A and B layouts as variants, since the direction isn't chosen yet.
5. Add example pages under `/examples` for each template, using the real headlines and article copy from the mockups.
6. Keep output markup compatible with the Optimizely integration: semantic `.ds-*` classes only, no Tailwind utilities in rendered markup, scoped CSS.
7. Check every page at 390px and 1440px wide, and flag any color pair below WCAG AA, including white on `--ana-green-500` buttons.

Work on a new branch. Don't merge or push to `main`.
