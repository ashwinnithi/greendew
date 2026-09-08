# Antigravity Workspace Safety & Project Rules — GenzGreen Website

## SOURCE OF TRUTH

The official GitHub repository:
https://github.com/ashwinnithi/genzgreen-website

is the sole source of truth for this project.

Local project root:
`C:\Users\91996\Documents\GenzGreen\genzgreen-website`

Production website:
https://www.genzgreen.com

---

## WORKSPACE BOUNDARY

Treat the repository root as the only active project workspace.

Never:
- Clone another repository inside this repository.
- Create another copy of this repository inside itself.
- Recursively copy the repository into a child directory.
- Create `outputs/` containing another copy of the project.
- Create recursive or nested directory structures.
- Use generated website output as the source project.
- Modify directories outside the project unless explicitly requested.

---

## GIT SAFETY

Never:
- Force push (`git push -f`).
- Reset or delete user work without explicit approval.
- Change remote URLs without approval.
- Commit without explicit instruction from the user.
- Push without explicit instruction from the user.
- Deploy without explicit instruction from the user.

Before making significant changes:
- Inspect the repository.
- Understand the existing architecture.
- Preserve the current deployment model.

---

## STATIC SITE ARCHITECTURE

This repository is a precompiled static website intended for direct hosting via GitHub Pages from `/ (root)` on branch `main`.

- Do NOT assume that `package.json`, `src/`, or Next.js source code exists in this repository.
- Do NOT generate a new application structure or run framework initializers simply because source files are absent.
- All internal navigation uses root-relative links with trailing slashes matching the static directory structure.

---

## BUILD OUTPUT SAFETY

- Never treat generated build output as the source repository.
- If a build/export process is ever introduced in the future, ensure its destination is outside the source repository or otherwise explicitly isolated.
- Never recursively copy a project into its own output directory.
