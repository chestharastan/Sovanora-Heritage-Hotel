# Design skills for this project

Installed from the article "5 Claude Skills That Fix Claude's Ugly UI" and used for the
Laterite & lotus redesign (see DESIGN.md and PRODUCT.md at the repo root).

| Folder | Source | Notes |
|---|---|---|
| `impeccable/` | github.com/pbakaus/impeccable (`.claude/skills/impeccable`, v4.13.0, Apache-2.0) | Full skill. Its `scripts/impeccable` launcher downloads a helper binary on first run; the redesign used the skill's written references instead. |
| `design-taste-frontend/` | github.com/leonxlnx/taste-skill (`skills/taste-skill`, v2.5.1, MIT) | Rules, references, checker scripts and light assets. Left out to keep the repo small: `assets/photos`, `assets/objects`, `assets/scenes`, `assets/moments`, `assets/icons` (stock media and tech-only scenes; this hotel has its own photographs). Reinstall in full with `npx skills add https://github.com/leonxlnx/taste-skill`. |
| `design-editorial/`, `design-paper/`, `design-storytelling/`, `design-refined/` | github.com/bergside/awesome-design-skills | Four of the 60+ styles that suit a heritage hotel. |

Not installed: Playwright CLI (the project already tests in a real browser with Playwright) and
img2threejs (photo-to-3D models, not needed for this site).
