# GEMINI.md

Instruction and behavior rules for the AI coding assistant (Gemini/Antigravity) on this repository.

## Project Context
* **Canonical Production Website:** `https://coefficientindia.com/`
* **Legacy Content Reference:** `docs/content-inventory.md` and the documented migration source files.
* **Project Scope:** Maintaining and extending a static, premium redesign of the CoEfficient company website (rebuilt using Astro + TypeScript + Tailwind CSS).

## Core Behavior Rules
1. **No Autopilot Copy/Content Changes:**
   * Do NOT change any website content or copy (e.g., for SEO, citability, formatting) unless explicitly asked by the user to do so.
   * Restrict edits to the absolute minimum required to satisfy the user prompt.

2. **Strict Git Limits (CRITICAL REQUIREMENT):**
   * Do NOT perform ANY git operations (including `git add`, `git commit`, `git push`, `git checkout`, `git merge`, or branch creation) unless the user has explicitly and specifically requested you to run that exact command in the prompt.
   * If you edit files, simply report the changes made to the files and wait for the user's explicit command to stage, commit, or push them. Do NOT automatically clean up, stage, or push them.
   * Never mention yourself (e.g., "Gemini", "AI assistant", "Antigravity") in git branch names.
   * Never add yourself as a co-author in git commit messages.

3. **Strict Task Boundaries:**
   * Only work on what the user has explicitly asked you to do.
   * Do not go out of your way to suggest or implement "extra" features, fixes, or optimizations that were not requested. Be disciplined and stick strictly to the requested scope.

## Skills and Subagent Orchestration
* **Cloned Agent Skills Path:** `/Users/paramveer/agent-skills-source/`
* **Instruction:** You are authorized to use any specialized skills and launch the subagents defined in this folder whenever you need to orchestrate or delegate tasks. You should proactively utilize these skills to assist you in resolving complex workflows and optimizing code.

## Technical Boundaries
* **Stack:** Astro + TypeScript + Tailwind CSS.
* **Architecture:** Must remain fully static (no backend, no database, no authentication).
* **Runtime:** Node.js 22.23.4 or newer.
* **Base Path:** The site uses `/` for local preview and static production hosting. GitHub Pages deployment is not supported.
* **Hosting Security:** Preserve `vercel.json` for Vercel deployments and document equivalent host-level configuration when another static server is used.
