# Archaeology Review: documentation-migration

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `documentation-migration` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

---

## Critical Context

1. **You have access to**: All current files on the `main` branch
2. **This document contains**: Historical commits, diffs, and deleted code that NO LONGER EXISTS
3. **Your job**: Identify what was PRESERVED, what was LOST, and what EVOLVED

---

## Two-Tier Review Methodology

### Tier 1: Philosophy & Documentation
For documentation, tenets, and architectural concepts:
- Does the **idea** still exist in current docs?
- Has the philosophy been preserved, evolved, or abandoned?
- Check: `docs/`, `README.md` files, inline comments

### Tier 2: Implementation & Code (CRITICAL)
For source code, APIs, and patterns - perform **LINE-BY-LINE** comparison:

| Check | Question |
|-------|----------|
| **Function Signatures** | Do the same functions exist with same parameters? |
| **Error Handling** | Are try/catch patterns, error types, and recovery strategies preserved? |
| **Edge Cases** | Are boundary conditions handled the same way? |
| **Configuration** | Are options, defaults, and settings preserved? |
| **Retry/Fallback** | Is resilience logic maintained? |
| **Type Safety** | Are branded types, guards, and validations preserved? |

---

## How to Perform Your Review

### Step 1: Study the Historical Code (Below)
Read through EVERY commit in this document. Pay attention to:
- File paths (many were deleted at commit `23a508f`)
- Function and class names
- Key patterns and abstractions
- Error handling approaches

### Step 2: Search the Current Codebase
For each significant pattern you find in the historical code:
1. Search for the class/function name in current `packages/`
2. Check if it exists in a different location (files may have moved)
3. Compare the implementation line-by-line

### Step 3: Classify Each Pattern

| Classification | Definition | Action |
|----------------|------------|--------|
| ✅ **PRESERVED** | Code exists in current with same/similar implementation | Document location |
| 🔄 **EVOLVED** | Concept exists but implementation changed significantly | Document both versions |
| 🔴 **MISSING** | Historical code not found in current codebase | Flag as gap, provide extraction command |
| 🆕 **NEW** | Current code with no historical precedent | Note for completeness |

---

## Your Output: Gap Analysis Document

Create a file at: `docs/archaeology/gaps/documentation-migration-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: documentation-migration

## Summary
- **Reviewer**: [Your Agent ID]
- **Date**: [Today's Date]
- **Commits Reviewed**: [Count]
- **Patterns Found**: [Count]

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| [Name] | [commit:path] | [packages/...] | [Any differences] |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| [Name] | [commit:path] | [N] | CRITICAL/HIGH/MEDIUM/LOW | git show [hash]:[path] |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| [Old pattern] | [New pattern] | [Explanation] |

## Recommendations
1. **[CRITICAL]** [Specific action for critical gaps]
2. **[HIGH]** [Specific action for high-priority gaps]
3. **[MEDIUM]** [Specific action for medium-priority gaps]
```

---

## Severity Classification

| Severity | Definition | Examples |
|----------|------------|----------|
| **CRITICAL** | Core functionality completely missing | JulesClient, entire subsystems |
| **HIGH** | Important feature missing, blocks use cases | API methods, key patterns |
| **MEDIUM** | Functionality reduced or degraded | Missing helpers, incomplete coverage |
| **LOW** | Nice-to-have, documentation, polish | Comments, examples, minor utilities |

---

## Important Notes

1. **Be thorough**: Every pattern in the historical code should be accounted for
2. **Be specific**: Include exact file paths and line numbers where possible
3. **Be actionable**: Every MISSING pattern should have a recovery command
4. **Don't assume**: If unsure whether something exists, search for it explicitly
5. **Focus on your domain**: Only analyze patterns relevant to `documentation-migration`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `documentation-migration`

```
7e7cb33 chore: complete archive cleanup - user adjustments
edf7b58 chore: major archive cleanup - reduce from 80+ to 25 files
65d91ef docs: Archive cleanup - remove duplicates, migrate remaining core docs
```

---

## Commit Details

### Commit: `7e7cb33`

**Message**: chore: complete archive cleanup - user adjustments

```
Author: Shadow Runner
Date: Mon Dec 29 08:30:33 2025 -0700

chore: complete archive cleanup - user adjustments

Removed remaining archive content:
- archive/audit/ (file history dumps)
- archive/docs/book/ (moved or removed)
- archive/docs/marketing/ (moved or removed)
- archive/docs/research/ (moved or removed)
- archive/features/ (test features)
- archive/scripts/ (utility scripts)
- archive/temp_*.ts (temp files)
- docs/requirements.md (adjusted by user)


 archive/apps/docs/.gitignore                       |    24 -
 archive/apps/docs/README.md                        |    73 -
 archive/apps/docs/components.json                  |    22 -
 archive/apps/docs/eslint.config.js                 |    23 -
 archive/apps/docs/index.html                       |    13 -
 archive/apps/docs/package.json                     |    42 -
 archive/apps/docs/public/vite.svg                  |     1 -
 archive/apps/docs/src/App.css                      |    42 -
 archive/apps/docs/src/App.tsx                      |    70 -
 archive/apps/docs/src/assets/react.svg             |     1 -
 archive/apps/docs/src/components/Layout.tsx        |   124 -
 archive/apps/docs/src/components/ui/badge.tsx      |    46 -
 archive/apps/docs/src/components/ui/button.tsx     |    62 -
 archive/apps/docs/src/components/ui/card.tsx       |    92 -
 archive/apps/docs/src/components/ui/separator.tsx  |    28 -
 archive/apps/docs/src/components/ui/tabs.tsx       |    64 -
 archive/apps/docs/src/index.css                    |   123 -
 archive/apps/docs/src/lib/utils.ts                 |     6 -
 archive/apps/docs/src/main.tsx                     |    10 -
 archive/apps/docs/src/pages/GettingStarted.tsx     |   150 -
 archive/apps/docs/src/pages/Landing.tsx            |   167 -
 .../src/pages/architecture/AgentFirstDeepDive.tsx  |   107 -
 .../docs/src/pages/architecture/Architecture.tsx   |   118 -
 .../docs/src/pages/architecture/AuditDeepDive.tsx  |   115 -
 .../docs/src/pages/architecture/ClientEntry.tsx    |   260 -
 .../src/pages/architecture/ContextDeepDive.tsx     |   275 -
 .../src/pages/architecture/ExecutionDeepDive.tsx   |   214 -
 .../src/pages/architecture/ExecutorDeepDive.tsx    |   162 -
 .../src/pages/architecture/ExtensionsDeepDive.tsx  |   133 -
 .../docs/src/pages/architecture/GrantsDeepDive.tsx |   344 -
 .../src/pages/architecture/GrantsInfoDeepDive.tsx  |   136 -
 .../docs/src/pages/architecture/PackageGraph.tsx   |   181 -
 .../src/pages/architecture/ProdGuardDeepDive.tsx   |   128 -
 .../src/pages/architecture/SecretsDeepDive.tsx     |   108 -
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/archive/apps/docs/.gitignore b/archive/apps/docs/.gitignore
deleted file mode 100644
index a547bf3..0000000
--- a/archive/apps/docs/.gitignore
+++ /dev/null
@@ -1,24 +0,0 @@
-# Logs
-logs
-*.log
-npm-debug.log*
-yarn-debug.log*
-yarn-error.log*
-pnpm-debug.log*
-lerna-debug.log*
-
-node_modules
-dist
-dist-ssr
-*.local
-
-# Editor directories and files
-.vscode/*
-!.vscode/extensions.json
-.idea
-.DS_Store
-*.suo
-*.ntvs*
-*.njsproj
-*.sln
-*.sw?
diff --git a/archive/apps/docs/README.md b/archive/apps/docs/README.md
deleted file mode 100644
index d2e7761..0000000
--- a/archive/apps/docs/README.md
+++ /dev/null
@@ -1,73 +0,0 @@
-# React + TypeScript + Vite
-
-This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
-
-Currently, two official plugins are available:
-
-- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
-- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
-
-## React Compiler
-
-The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
-
-## Expanding the ESLint configuration
-
-If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:
-
-```js
-export default defineConfig([
-  globalIgnores(['dist']),
-  {
-    files: ['**/*.{ts,tsx}'],
-    extends: [
-      // Other configs...
-
-      // Remove tseslint.configs.recommended and replace with this
-      tseslint.configs.recommendedTypeChecked,
-      // Alternatively, use this for stricter rules
-      tseslint.configs.strictTypeChecked,
-      // Optionally, add this for stylistic rules
-      tseslint.configs.stylisticTypeChecked,
-
-      // Other configs...
-    ],
-    languageOptions: {
-      parserOptions: {
-        project: ['./tsconfig.node.json', './tsconfig.app.json'],
-        tsconfigRootDir: import.meta.dirname,
-      },
-      // other options...
-    },
-  },
-])
-```
-
-You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:
-
-```js
-// eslint.config.js
-import reactX from 'eslint-plugin-react-x'
-import reactDom from 'eslint-plugin-react-dom'
-
-export default defineConfig([
-  globalIgnores(['dist']),
-  {
-    files: ['**/*.{ts,tsx}'],
-    extends: [
-      // Other configs...
-      // Enable lint rules for React
-      reactX.configs['recommended-typescript'],
-      // Enable lint rules for React DOM
-      reactDom.configs.recommended,
-    ],
-    languageOptions: {
-      parserOptions: {
-        project: ['./tsconfig.node.json', './tsconfig.app.json'],
-        tsconfigRootDir: import.meta.dirname,
-      },
-      // other options...
-    },
-  },
-])
-```
diff --git a/archive/apps/docs/components.json b/archive/apps/docs/components.json
deleted file mode 100644
index 2b0833f..0000000
--- a/archive/apps/docs/components.json
+++ /dev/null
@@ -1,22 +0,0 @@
-{
-  "$schema": "https://ui.shadcn.com/schema.json",
-  "style": "new-york",
-  "rsc": false,
-  "tsx": true,
-  "tailwind": {
-    "config": "",
-    "css": "src/index.css",
-    "baseColor": "neutral",
-    "cssVariables": true,
-    "prefix": ""
-  },
-  "iconLibrary": "lucide",
-  "aliases": {
-    "components": "@/components",
-    "utils": "@/lib/utils",
-    "ui": "@/components/ui",
-    "lib": "@/lib",
-    "hooks": "@/hooks"
-  },
-  "registries": {}
-}
diff --git a/archive/apps/docs/eslint.config.js b/archive/apps/docs/eslint.config.js
deleted file mode 100644
index 5e6b472..0000000
--- a/archive/apps/docs/eslint.config.js
+++ /dev/null
@@ -1,23 +0,0 @@
-import js from '@eslint/js'
-import globals from 'globals'
-import reactHooks from 'eslint-plugin-react-hooks'
-import reactRefresh from 'eslint-plugin-react-refresh'
-import tseslint from 'typescript-eslint'
-import { defineConfig, globalIgnores } from 'eslint/config'
-
-export default defineConfig([
-  globalIgnores(['dist']),
-  {
-    files: ['**/*.{ts,tsx}'],
-    extends: [
-      js.configs.recommended,
-      tseslint.configs.recommended,
-      reactHooks.configs.flat.recommended,
-      reactRefresh.configs.vite,
-    ],
-    languageOptions: {
-      ecmaVersion: 2020,
-      globals: globals.browser,
-    },
-  },
-])
diff --git a/archive/apps/docs/index.html b/archive/apps/docs/index.html
deleted file mode 100644
index 298ba5a..0000000
--- a/archive/apps/docs/index.html
+++ /dev/null
@@ -1,13 +0,0 @@
-<!doctype html>
-<html lang="en">
-  <head>
-    <meta charset="UTF-8" />
-    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
-    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
-    <title>docs</title>
-  </head>
-  <body>
-    <div id="root"></div>
-    <script type="module" src="/src/main.tsx"></script>
-  </body>
-</html>
diff --git a/archive/apps/docs/package.json b/archive/apps/docs/package.json
deleted file mode 100644
index dccb9f3..0000000
--- a/archive/apps/docs/package.json
+++ /dev/null
@@ -1,42 +0,0 @@
-{
-  "name": "docs",
-  "private": true,
-  "version": "0.0.0",
-  "type": "module",
-  "scripts": {
-    "dev": "vite",
-    "build": "tsc -b && vite build",
-    "lint": "eslint .",
-    "preview": "vite preview"
-  },
-  "dependencies": {
-    "@radix-ui/react-separator": "^1.1.8",
-    "@radix-ui/react-slot": "^1.2.4",
-    "@radix-ui/react-tabs": "^1.1.13",
-    "class-variance-authority": "^0.7.1",
-    "clsx": "^2.1.1",
-    "lucide-react": "^0.562.0",
-    "react": "^19.2.0",
-    "react-dom": "^19.2.0",
-    "react-router-dom": "^7.11.0",
-    "tailwind-merge": "^3.4.0"
-  },
-  "devDependencies": {
-    "@eslint/js": "^9.39.1",
-    "@tailwindcss/vite": "^4.1.18",
-    "@types/node": "^24.10.1",
-    "@types/react": "^19.2.5",
-    "@types/react-dom": "^19.2.3",
-    "@vitejs/plugin-react": "^4.2.1",
-    "eslint": "^9.39.1",
-    "eslint-plugin-react-hooks": "^7.0.1",
-    "eslint-plugin-react-refresh": "^0.4.24",
-    "globals": "^16.5.0",
-    "tailwindcss": "^4.1.18",
-    "tw-animate-css": "^1.4.0",
-    "typescript": "~5.9.3",
-    "typescript-eslint": "^8.46.4",
-    "vite": "^5.4.14",
-    "vite-tsconfig-paths": "^6.0.3"
-  }
-}
\ No newline at end of file
diff --git a/archive/apps/docs/public/vite.svg b/archive/apps/docs/public/vite.svg
deleted file mode 100644
index e7b8dfb..0000000
--- a/archive/apps/docs/public/vite.svg
+++ /dev/null
@@ -1 +0,0 @@
-<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="31.88" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 257"><defs><linearGradient id="IconifyId1813088fe1fbc01fb466" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%"><stop offset="0%" stop-color="#41D1FF"></stop><stop offset="100%" stop-color="#BD34FE"></stop></linearGradient><linearGradient id="IconifyId1813088fe1fbc01fb467" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%"><stop offset="0%" stop-color="#FFEA83"></stop><stop offset="8.333%" stop-color="#FFDD35"></stop><stop offset="100%" stop-color="#FFA800"></stop></linearGradient></defs><path fill="url(#IconifyId1813088fe1fbc01fb466)" d="M255.153 37.938L134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"></path><path fill="url(#IconifyId1813088fe1fbc01fb467)" d="M185.432.063L96.44 17.501a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028l72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"></path></svg>
\ No newline at end of file
diff --git a/archive/apps/docs/src/App.css b/archive/apps/docs/src/App.css
deleted file mode 100644
index b9d355d..0000000
--- a/archive/apps/docs/src/App.css
+++ /dev/null
@@ -1,42 +0,0 @@
-#root {
-  max-width: 1280px;
-  margin: 0 auto;
-  padding: 2rem;
-  text-align: center;
-}
-
-.logo {
-  height: 6em;
-  padding: 1.5em;
-  will-change: filter;
-  transition: filter 300ms;
-}
-.logo:hover {
-  filter: drop-shadow(0 0 2em #646cffaa);
-}
-.logo.react:hover {
-  filter: drop-shadow(0 0 2em #61dafbaa);
-}
-
-@keyframes logo-spin {
-  from {
-    transform: rotate(0deg);
-  }
-  to {
-    transform: rotate(360deg);
-  }
-}
-
-@media (prefers-reduced-motion: no-preference) {
-  a:nth-of-type(2) .logo {
-    animation: logo-spin infinite 20s linear;
-  }
-}
-
-.card {
-  padding: 2em;
-}
-
-.read-the-docs {
-  color: #888;
-}
diff --git a/archive/apps/docs/src/App.tsx b/archive/apps/docs/src/App.tsx
deleted file mode 100644
index 39a7277..0000000
--- a/archive/apps/docs/src/App.tsx
+++ /dev/null
@@ -1,70 +0,0 @@
-import { BrowserRouter, Routes, Route } from 'react-router-dom'
-import { Layout } from './components/Layout'
-import { LandingPage } from './pages/Landing'
-import { GettingStartedPage } from './pages/GettingStarted'
-import { ConceptsPage } from './pages/concepts/Concepts'
-import { ContextPage } from './pages/concepts/Context'
-import { GrantsPage } from './pages/concepts/Grants'
-import { ProvidersPage } from './pages/concepts/Providers'
-import { ExecutionModesPage } from './pages/concepts/ExecutionModes'
-import { ArchitecturePage } from './pages/architecture/Architecture'
-import { ClientEntryPage } from './pages/architecture/ClientEntry'
-import { PackageGraphPage } from './pages/architecture/PackageGraph'
-import { GrantsDeepDivePage } from './pages/architecture/GrantsDeepDive'
-import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
-import { ExecutorDeepDivePage } from './pages/architecture/ExecutorDeepDive'
-import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
-import { ExecutionDeepDivePage } from './pages/architecture/ExecutionDeepDive'
-import { ExtensionsDeepDivePage } from './pages/architecture/ExtensionsDeepDive'
-import { AuditDeepDivePage } from './pages/architecture/AuditDeepDive'
-import { TopologyDeepDivePage } from './pages/architecture/TopologyDeepDive'
-import { SecretsDeepDivePage } from './pages/architecture/SecretsDeepDive'
-import { ProdGuardDeepDivePage } from './pages/architecture/ProdGuardDeepDive'
-import { AgentFirstDeepDivePage } from './pages/architecture/AgentFirstDeepDive'
-import { ContributingPage } from './pages/contributing/Contributing'
-import { AddingProviderGuidePage } from './pages/contributing/AddingProviderGuide'
-import { AddingExtensionGuidePage } from './pages/contributing/AddingExtensionGuide'
-import { ArchitectureDecisionsPage } from './pages/contributing/ArchitectureDecisions'
-import { PlaygroundPage } from './pages/interactive/Playground'
-import { PackageTourPage } from './pages/interactive/PackageTour'
-
-function App() {
-  return (
-    <BrowserRouter>
-      <Routes>
-        <Route path="/" element={<Layout />}>
-          <Route index element={<LandingPage />} />
-          <Route path="getting-started" element={<GettingStartedPage />} />
-          <Route path="concepts" element={<ConceptsPage />} />
-          <Route path="concepts/context" element={<ContextPage />} />
-          <Route path="concepts/grants" element={<GrantsPage />} />
-          <Route path="concepts/providers" element={<ProvidersPage />} />
-          <Route path="concepts/execution-modes" element={<ExecutionModesPage />} />
-          <Route path="architecture" element={<ArchitecturePage />} />
-          <Route path="architecture/client" element={<ClientEntryPage />} />
-          <Route path="architecture/packages" element={<PackageGraphPage />} />
-          <Route path="architecture/grants" element={<GrantsDeepDivePage />} />
-          <Route path="architecture/context" element={<ContextDeepDivePage />} />
-          <Route path="architecture/executor" element={<ExecutorDeepDivePage />} />
-          <Route path="architecture/grants-info" element={<GrantsInfoDeepDivePage />} />
-          <Route path="architecture/execution" element={<ExecutionDeepDivePage />} />
-          <Route path="architecture/extensions" element={<ExtensionsDeepDivePage />} />
-          <Route path="architecture/audit" element={<AuditDeepDivePage />} />
-          <Route path="architecture/topology" element={<TopologyDeepDivePage />} />
-          <Route path="architecture/secrets" element={<SecretsDeepDivePage />} />
-          <Route path="architecture/prod-guard" element={<ProdGuardDeepDivePage />} />
-          <Route path="architecture/agent-first" element={<AgentFirstDeepDivePage />} />
-          <Route path="contributing" element={<ContributingPage />} />
-          <Route path="contributing/new-provider" element={<AddingProviderGuidePage />} />
-          <Route path="contributing/new-extension" element={<AddingExtensionGuidePage />} />
-          <Route path="contributing/decisions" element={<ArchitectureDecisionsPage />} />
-          <Route path="playground" element={<PlaygroundPage />} />
-          <Route path="package-tour" element={<PackageTourPage />} />
-        </Route>
-      </Routes>
-    </BrowserRouter>
-  )
-}
-
-export default App
-
diff --git a/archive/apps/docs/src/assets/react.svg b/archive/apps/docs/src/assets/react.svg
deleted file mode 100644
index 6c87de9..0000000
--- a/archive/apps/docs/src/assets/react.svg
+++ /dev/null
@@ -1 +0,0 @@
-<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="35.93" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 228"><path fill="#00D8FF" d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z"></path></svg>
\ No newline at end of file
diff --git a/archive/apps/docs/src/components/Layout.tsx b/archive/apps/docs/src/components/Layout.tsx
deleted file mode 100644
index 57f5ec4..0000000
--- a/archive/apps/docs/src/components/Layout.tsx
+++ /dev/null
@@ -1,124 +0,0 @@
-import { Outlet, Link, useLocation } from 'react-router-dom'
-import { Button } from '@/components/ui/button'
-import { Separator } from '@/components/ui/separator'
-
-const navItems = [
-    { path: '/getting-started', label: 'Getting Started' },
-    { path: '/concepts', label: 'Concepts' },
-    { path: '/architecture', label: 'Architecture' },
-    { path: '/contributing', label: 'Contributing' },
-    { path: '/playground', label: 'Playground' },
-    { path: '/package-tour', label: 'Package Tour' },
-]
-
-const conceptItems = [
-    { path: '/concepts/context', label: 'Context' },
-    { path: '/concepts/grants', label: 'Grants' },
-    { path: '/concepts/providers', label: 'Providers' },
-    { path: '/concepts/execution-modes', label: 'Execution Modes' },
-]
-
-const architectureItems = [
-    { path: '/architecture/client', label: '@mset/client' },
-    { path: '/architecture/packages', label: 'Package Graph' },
-    { path: '/architecture/grants', label: '@mset/grants' },
-    { path: '/architecture/context', label: '@mset/context' },
-    { path: '/architecture/executor', label: '@mset/executor' },
-    { path: '/architecture/grants-info', label: '@mset/grants-info' },
-    { path: '/architecture/execution', label: 'Layer 1: Execution' },
-    { path: '/architecture/extensions', label: 'Layer 2: Extensions' },
-    { path: '/architecture/audit', label: '@mset/audit' },
-    { path: '/architecture/topology', label: 'Topology & Spawning' },
-    { path: '/architecture/secrets', label: 'Secrets & Satchel' },
-    { path: '/architecture/prod-guard', label: 'ProdGuard' },
-    { path: '/architecture/agent-first', label: 'Agent-First Design' },
-]
-
-const contributingItems = [
-    { path: '/contributing', label: 'Overview' },
-    { path: '/contributing/new-provider', label: 'New Provider' },
-    { path: '/contributing/new-extension', label: 'New Extension' },
-    { path: '/contributing/decisions', label: 'Architecture Decisions' },
-]
-
-export function Layout() {
-    const location = useLocation()
-    const isLanding = location.pathname === '/'
-    const isConcepts = location.pathname.startsWith('/concepts')
-    const isArchitecture = location.pathname.startsWith('/architecture')
-    const isContributing = location.pathname.startsWith('/contributing')
-
-    const sidebarItems = isConcepts ? conceptItems : isArchitecture ? architectureItems : isContributing ? contributingItems : []
-    const sidebarTitle = isConcepts ? 'Core Concepts' : isArchitecture ? 'Architecture' : isContributing ? 'Contributing' : ''
-    const showSidebar = isConcepts || isArchitecture || isContributing
-
-    return (
-        <div className="min-h-screen bg-slate-950 text-white">
-            {/* Header */}
-            <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800">
-                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
-                    <Link to="/" className="text-xl font-bold bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent">
-                        01 Client
-                    </Link>
-                    <nav className="flex gap-2">
-                        {navItems.map((item) => (
-                            <Button
-                                key={item.path}
-                                variant={location.pathname.startsWith(item.path) ? 'secondary' : 'ghost'}
-                                size="sm"
-                                asChild
-                            >
-                                <Link to={item.path}>{item.label}</Link>
-                            </Button>
-                        ))}
-                        <Button variant="outline" size="sm" asChild>
-                            <a href="https://github.com/vanderstack/project-mset-01-client" target="_blank" rel="noopener">
-                                GitHub
-                            </a>
-                        </Button>
-                    </nav>
-                </div>
-            </header>
-
-            {/* Main content */}
-            <div className="flex">
-                {/* Sidebar */}
-                {showSidebar && (
-                    <aside className="w-64 border-r border-slate-800 p-6 sticky top-16 h-[calc(100vh-4rem)]">
-                        <h3 className="text-sm font-semibold text-slate-400 mb-4">{sidebarTitle}</h3>
-                        <nav className="space-y-1">
-                            {sidebarItems.map((item) => (
-                                <Link
-                                    key={item.path}
-                                    to={item.path}
-                                    className={`block px-3 py-2 rounded-md text-sm transition-colors ${location.pathname === item.path
-                                        ? 'bg-emerald-500/10 text-emerald-400'
-                                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
-                                        }`}
-                                >
-                                    {item.label}
-                                </Link>
-                            ))}
-                        </nav>
-                    </aside>
-                )}
-
-                {/* Page content */}
-                <main className={`flex-1 ${isLanding ? '' : 'container mx-auto px-6 py-12'}`}>
-                    <Outlet />
-                </main>
-            </div>
-
-            {/* Footer */}
-            {!isLanding && (
-                <>
-                    <Separator className="bg-slate-800" />
-                    <footer className="container mx-auto px-6 py-8 text-center text-slate-500 text-sm">
-                        Project MSET · Built with TypeScript · MIT License
-                    </footer>
-                </>
-            )}
```

</details>

---

### Commit: `edf7b58`

**Message**: chore: major archive cleanup - reduce from 80+ to 25 files

```
Author: Shadow Runner
Date: Mon Dec 29 08:23:34 2025 -0700

chore: major archive cleanup - reduce from 80+ to 25 files

Moved to canonical docs/:
- requirements.md (100KB formal spec with R-* requirement IDs)

Deleted (noise/duplicates/historical):
- 10 loose files (duplicates, session audits)
- 10 subdirectories (architecture/, design/, context-jumpstart/,
  migration-plans/, tutorials/, status/, session-handoff/,
  session-snapshot/, retrospectives/, philosophy/)
- research/consolidated/, research/distilled/ subdirs
- Large noise files: git_history_index (267KB), file_relevance (71KB)

Preserved (ethos content):
- book/ (13 chapters, ~200KB)
- marketing/ (6 use case docs)
- theo_demo_strategy.md (outreach strategy)
- research/ remaining files (5 files)


 archive/docs/CONTRIBUTING-GHERKIN.md               |    88 -
 archive/docs/DRY_RUN.md                            |    50 -
 archive/docs/README.md                             |    14 -
 archive/docs/architecture/ergonomics_review.md     |    79 -
 archive/docs/architecture/fluent_api_evaluation.md |    61 -
 ...2-24-12-43-JUMPSTART-unified-grant-migration.md |   912 -
 ...25-10-04-JUMPSTART-ultra-modular-type-system.md |  1079 -
 archive/docs/contributor_ergonomics_roadmap.md     |   176 -
 .../docs/design/agent-observability-scenarios.md   |   118 -
 ...12-24-13-10-DECOMMISSION-PLAN-legacy-removal.md |   162 -
 archive/docs/product_vision.md                     |   126 -
 archive/docs/research/blog-series-index.md         |    78 -
 .../research/consolidated/active_foundation.md     |  4486 --
 .../docs/research/consolidated/artifacts_noise.md  | 12149 -----
 .../research/consolidated/config_boilerplate.md    |   368 -
 archive/docs/research/consolidated/core_ethos.md   | 20232 ---------
 .../docs/research/consolidated/functional_logic.md | 44464 -------------------
 archive/docs/research/contextual_file_relevance.md |   770 -
 archive/docs/research/corrected-timeline.md        |   208 -
 .../research/distilled/01_config_boilerplate.md    |   107 -
 archive/docs/research/distilled/02_core_ethos.md   |   183 -
 .../docs/research/distilled/03_functional_logic.md |   218 -
 .../research/distilled/04_active_foundation.md     |   111 -
 .../distilled/05_core_platform_inventory.md        |   250 -
 .../docs/research/dry-run-cleanup-retrospective.md |    49 -
 archive/docs/research/file_relevance_report.md     |   752 -
 archive/docs/research/git_history_index.md         |  6685 ---
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/archive/docs/CONTRIBUTING-GHERKIN.md b/archive/docs/CONTRIBUTING-GHERKIN.md
deleted file mode 100644
index d02ecab..0000000
--- a/archive/docs/CONTRIBUTING-GHERKIN.md
+++ /dev/null
@@ -1,88 +0,0 @@
-# Contributing Gherkin Runbooks
-
-This guide explains how to contribute Gherkin runbooks and step definitions.
-
-## Quick Start
-
-```bash
-# Run all runbooks
-pnpm test:runbooks
-
-# Run only @mocked scenarios
-pnpm test:runbooks --tags @mocked
-
-# Run a specific feature
-pnpm test:runbooks features/jumpbox/ssh-chaining.feature
-```
-
-## Project Structure
-
-```
-features/
-├── support/
-│   └── world.ts         # Cucumber world setup (imports steps)
-├── step_definitions/
-│   ├── types.ts         # Shared type definitions
-│   ├── common.steps.ts  # Context & topology steps
-│   └── ssh.steps.ts     # SSH-specific steps
-└── jumpbox/
-    └── ssh-chaining.feature  # Feature files by domain
-```
-
-## Adding a New Step
-
-1. **Find the right domain file** (e.g., `ssh.steps.ts`)
-
-2. **Add the step with JSDoc**:
-
-```typescript
-/**
- * @step When I execute "{command}" on "{host}"
- * @phase authorized
- * @evidence execResult: { command, exitCode, stdout }
- */
-When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
-    const connection = this.state.sshConnections[host];
-    const result = await connection.exec(cmd);
-    this.state.evidence['execResult'] = result;
-});
-```
-
-3. **Key conventions**:
-   - Use `{string}` for Cucumber expressions (not regex)
-   - Document the `@phase` requirement
-   - Document `@evidence` keys captured
-   - Use `this: RunbookWorld` for type safety
-
-## Phase Model
-
-| Phase | Context | Can Do |
-|-------|---------|--------|
-| `pending` | None | Only Given steps that create context |
-| `authorized` | Execute capability | SSH, shell commands (read-only) |
-| `escalated` | Execute + Mutate | Destructive operations |
-
-**Given** steps can transition phases. **When/Then** cannot.
-
-## Tagging Conventions
-
-| Tag | Meaning |
-|-----|---------|
-| `@mocked` | Uses mock providers only |
-| `@real` | Requires real infrastructure |
-| `@infra` | Infrastructure-related |
-| `@skip` | Temporarily disabled |
-
-## Adding a New Provider's Steps
-
-1. Create `features/step_definitions/{provider}.steps.ts`
-2. Import the provider from its package
-3. Add import to `features/support/world.ts`
-4. Follow the JSDoc conventions
-
-## Best Practices
-
-- **Prefer existing steps** before creating new ones
-- **Use `@mocked` for CI** - real tests should be opt-in
-- **Keep steps thin** - complex logic belongs in providers
-- **Capture evidence** - Then steps verify, not compute
diff --git a/archive/docs/DRY_RUN.md b/archive/docs/DRY_RUN.md
deleted file mode 100644
index 55ec30c..0000000
--- a/archive/docs/DRY_RUN.md
+++ /dev/null
@@ -1,50 +0,0 @@
-# Dry Run & Trace Strategy
-
-This document outlines the strategy for running code safely without side effects.
-
-## Overview
-
-The 01 Client uses a **Trace by Default** philosophy. You don't need a special "Dry Run" mode because the default mode *is* a dry run.
-
-### The Old Way (Deprecated)
-Previously, we used a `DRY_RUN=1` environment variable and `DryRunExecutor` classes.
-```bash
-DRY_RUN=1 pnpm test
-```
-
-### The New Way (Trace by Default)
-Now, every `Context` starts in Trace mode.
-
-```typescript
-// Default context = Trace Mode
-const ctx = createContext();
-
-// This logs the command but DOES NOT execute it
-await ctx.use(ShellProvider).exec('rm -rf /');
-// Output: [TRACE] exec: rm -rf /
-```
-
-## How it Works
-
-1.  **Trace Executor**: The default executor in `Context` is `TraceExecutor`. It records operations to `ctx.audit` but performs no side effects.
-2.  **Mock Providers**: Providers like `TailscaleProvider` have a `withMock()` implementation. By default, they use this mock implementation unless you explicitly configure them otherwise.
-3.  **Audit Trail**: You can inspect `ctx.audit.entries` to verify what *would* have happened.
-
-## Running Tests
-
-You don't need special flags. Just run your tests.
-
-```bash
-pnpm test
-```
-
-Tests should generally use:
-1.  **Trace Mode** for verifying command generation logic.
-2.  **Mock Providers** for verifying data parsing and logic flow.
-3.  **Real Mode** (only in specific E2E suites) for verifying actual infrastructure interaction.
-
-## Best Practices
-
--   **Trust the Default**: Don't try to force "Real" execution unless you absolutely need it.
--   **Inspect the Audit**: Use `ctx.audit` to verify behavior.
--   **Use Mock Data**: Providers export helper functions to generate mock data for tests.
diff --git a/archive/docs/README.md b/archive/docs/README.md
deleted file mode 100644
index ddb0b97..0000000
--- a/archive/docs/README.md
+++ /dev/null
@@ -1,14 +0,0 @@
-# Archive
-
-This directory contains historical documents that are no longer actively maintained but preserved for reference.
-
-## Contents
-
-- **Session artifacts**: Handoff documents, snapshots, and audits from development sessions
-- **Retrospectives**: Historical retrospectives from specific dates
-- **Migration plans**: Past migration documentation
-- **Strategy docs**: Internal strategy documents (e.g., theo_demo_strategy.md)
-
-## Status
-
-These documents may reference outdated package names (e.g., `@mset/client-impl`) or APIs. Consult the main documentation for current patterns.
diff --git a/archive/docs/architecture/ergonomics_review.md b/archive/docs/architecture/ergonomics_review.md
deleted file mode 100644
index 51e0ee9..0000000
--- a/archive/docs/architecture/ergonomics_review.md
+++ /dev/null
@@ -1,79 +0,0 @@
-# Ergonomics & Extensibility Review
-
-## Birdseye Perspective
-While the consumer experience of the Fluent API is excellent ("The Sweet Spot"), the **contributor experience** suffers from monolithic design patterns. Currently, extending the core functionality (e.g., adding a `kubectl` step or a new platform primitive) requires modifying the "God Class" (`NodeBuilderImpl`) and the hardcoded execution logic (`RealExecutor`).
-
-## Identified Bottlenecks
-
-### 1. The Monolithic Builder (`NodeBuilderImpl`)
-`NodeBuilderImpl` handles everything:
-- **State**: Managing the chain, secrets, and capabilities.
-- **Fluent API**: Implementing `ssh`, `lxc`, `docker`, etc.
-- **Type Safety**: Managing the complex Phantom Types.
-
-**Impact**: Adding a new method requires modifying this central file, increasing the risk of regressions and merge conflicts.
-
-### 2. Hardcoded Execution Logic (`RealExecutor`)
-`RealExecutor` uses a hardcoded `switch` statement on `ChainStep.type` (`ssh` | `lxc` | `docker`).
-**Impact**: Adding a new step type requires modifying the core executor. The `ChainStep` type definition is also a closed union, preventing external extension.
-
-## Opportunities for Improvement
-
-### 1. The Step Handler Registry (Decoupling Execution)
-**Concept**: Move execution logic out of `RealExecutor` into discrete handlers.
-
-**Proposed Architecture**:
-```typescript
-// Core Interface
-interface StepHandler {
-    wrap(command: string, step: ChainStep): string;
-}
-
-// Registry
-class StepRegistry {
-    register(type: string, handler: StepHandler);
-    get(type: string): StepHandler;
-}
-
-// RealExecutor (Generic)
-buildChainCommand(command, chain) {
-    for (const step of chain) {
-        const handler = registry.get(step.type);
-        command = handler.wrap(command, step);
-    }
-    return command;
-}
-```
-**Benefit**: Contributors can add `KubectlStepHandler` without touching `RealExecutor`.
-
-### 2. Module Augmentation (Decoupling the Builder)
-**Concept**: Use TypeScript's Module Augmentation to allow splitting `NodeBuilderImpl` into feature-specific files.
-
-**Proposed Pattern**:
-Instead of one 500-line class, we have:
-- `builder/core.ts`: State management.
-- `builder/extensions/docker.ts`: Adds `.docker()` method.
-- `builder/extensions/lxc.ts`: Adds `.lxc()` method.
-
-```typescript
-// builder/extensions/docker.ts
-declare module '../node-builder' {
-    interface NodeBuilderImpl {
-        docker(container: string): ...
-    }
-}
-
-NodeBuilderImpl.prototype.docker = function(container) { ... }
-```
-**Benefit**: Keeps the "Fluent" API for consumers but organizes code better for maintainers.
-
-### 3. Provider-First Topology
-**Concept**: Elevate `ITypedProvider` to handle topology changes, making `ssh` and `lxc` just "Built-in Providers".
-
-**Vision**:
-If `ssh` is just a provider, then `builder.ssh('host')` becomes syntactic sugar for `builder.use(new SshProvider('host'))`.
-This would allow `NodeBuilderImpl` to become a generic "Chain Builder" with zero domain knowledge.
-
-## Recommendation
-1.  **Immediate Win**: Implement the **Step Handler Registry**. This solves the runtime extensibility problem and cleans up `RealExecutor`.
-2.  **Strategic Shift**: Move towards **Module Augmentation** or **Mixin** patterns to decompose `NodeBuilderImpl` over time.
diff --git a/archive/docs/architecture/fluent_api_evaluation.md b/archive/docs/architecture/fluent_api_evaluation.md
deleted file mode 100644
index 67ba0ff..0000000
--- a/archive/docs/architecture/fluent_api_evaluation.md
+++ /dev/null
@@ -1,61 +0,0 @@
-# Fluent API Architecture & Evaluation
-
-## Overview
-This document captures the architectural reasoning behind the `NodeBuilder` Fluent API, specifically analyzing its similarities to .NET's `IQueryable`, the trade-offs of using TypeScript, and the underlying design patterns.
-
-## 1. The Core Concept: Distributed Execution Monad
-The `NodeBuilder` implementation is effectively a **Distributed Execution Monad**, sharing significant conceptual DNA with the `IQueryable<T>` pattern found in the .NET ecosystem.
-
-### "Building a Recipe vs. Cooking"
-Both systems rely heavily on **Deferred Execution**:
-*   **C# `IQueryable`**: Calling `.Where(x => x.Id > 5)` does not execute a query. It adds a node to an Abstract Syntax Tree (AST). Execution is deferred until a terminal method (e.g., `.ToList()`) is called.
-*   **MSET `NodeBuilder`**: Calling `.ssh('host')` or `.withSecret('key')` does not perform network operations. It pushes a `ChainStep` into an internal array (our linear AST). Execution is deferred until `.exec()`, `.authorize()`, or `.checkPolicy()` is invoked.
-
-### The "Provider" Model
-*   **C#**: Uses `IQueryProvider` to translate the Expression Tree into SQL, OData, etc.
-*   **MSET**: Uses `IExecutor` (specifically `RealExecutor` vs. `DryRunExecutor`) to translate the `ChainStep[]` into actual SSH commands, Docker exec strings, or mock log entries.
-
-### State Machine Differences
-*   **Data vs. Infrastructure**: `IQueryable` state tracks filtering and projection (`Select`). `NodeBuilder` state tracks **Capabilities** (Permissions) and **Context** (Topology/Secrets).
-*   **Phantom Types**: In TypeScript, we use Phantom Types (`INodeBuilderRaw<C, S>`) to enforce these state transitions at compile-time, whereas C# often relies on runtime reflection of the Expression Tree.
-
-## 2. Why TypeScript? (vs. C# / F# / Rust)
-The decision to build this DSL in TypeScript involves a specific trade-off between **Library Author Complexity** and **Consumer Ergonomics**.
-
-### The Trade-off
-*   **Library Author Pain**: In TypeScript, we must manually build the AST (`this.chain.push(...)`) and enforce types with Phantoms. C# would provide the Expression Tree for free via the runtime.
-*   **Consumer Superpower**: TypeScript offers **Structural Typing** and **Union Types**. We can represent a node with multiple capabilities simply as `C | 'execute' | 'mutate'`. In C#, this would likely require complex inheritance hierarchies or interface explosions.
-
-### The "Bindings" Trap
-Building the core in a language like Rust or C# would introduce:
-1.  **Distribution Complexity**: Managing binary blobs for multiple OS/Arch combinations.
-2.  **Serialization Overhead**: FFI boundaries requiring JSON serialization for every call.
-3.  **Type Fidelity Loss**: Manually syncing `.d.ts` files with the native core.
-
-### Verdict
-TypeScript allows us to embed a **Domain Specific Language (DSL)** directly into the consumer's environment. The complexity is contained within `NodeBuilderImpl`, allowing consumers to enjoy a "Pit of Success" experience with zero binary dependencies and seamless IDE integration.
-
-## 3. The Visitor Pattern
-The architecture utilizes the **Visitor Pattern**, though it is implemented implicitly rather than formally.
-
-### The "Hidden" Visitor
-*   **Element**: The `ChainStep` array (the AST).
-*   **Visitor**: The `IExecutor` implementation (`RealExecutor`, `DryRunExecutor`).
-*   **Visit Method**: `exec(chain, ...)`
-
-When `builder.exec()` is called, the builder delegates the structure (the chain) to the executor. The executor "visits" the chain to perform the interpretation (SSH, Logging, Graph Updates).
-
-### Why not a Formal Visitor?
-A formal implementation (e.g., `step.accept(visitor)`) was considered but rejected to maintain simplicity:
-1.  **Data is Data**: Keeping `ChainStep` as a simple JSON-serializable object (POJO) simplifies debugging and serialization.
-2.  **Decoupling**: The interpretation logic remains completely separated in `RealExecutor`, without requiring boilerplate classes for every step type.
-
-## 4. Implementation Status (2025-12-27)
-
-The Fluent API vision has been realized via the `@mset/client-fluent` and `@mset/provider-registry` packages.
-
-- **`FluentContext`**: Implements the "Distributed Execution Monad" with chainable steps.
-- **Trace to Code (`unwrap`)**: Realizes the "Pit of Success" by allowing users to generate explicit composition code from their fluent scripts.
-- **Registry Integration**: Decouples providers from the core/fluent packages, enabling optimal tree-shaking while maintaining the ergonomics of the fluent interface.
-
-This architecture successfully balances "Consumer Superpowers" (Structural Typing) with "Provider Agnosticism".
diff --git a/archive/docs/context-jumpstart/2025-12-24-12-43-JUMPSTART-unified-grant-migration.md b/archive/docs/context-jumpstart/2025-12-24-12-43-JUMPSTART-unified-grant-migration.md
deleted file mode 100644
index 31ccc8b..0000000
--- a/archive/docs/context-jumpstart/2025-12-24-12-43-JUMPSTART-unified-grant-migration.md
+++ /dev/null
@@ -1,912 +0,0 @@
-# Context Jumpstart: Unified Grant Migration - Complete Reality Dump
-
-**Generated:** 2025-12-24T12:43:00-07:00  
-**Branch:** `feature/unified-migration`  
-**Last Commit:** `03e9ece` - "docs: Add session handoff for 2025-12-24 - Cucumber fixes and Caddy provider"  
-**Purpose:** Exhaustive context for future AI agent instances to understand the TRUE state of this codebase, not the aspirational documentation.
-
----
-
-## SECTION 1: The "Lies" vs. "Reality" Audit (CRITICAL)
-
-This section explicitly documents where documentation, comments, and design intentions diverge from actual implementation.
-
-### 1.1 LIE: "The old type system is deprecated"
-
-**Documentation claims (README.md, file headers):**
-```typescript
-// @deprecated - Use the unified provider from ./provider-unified.ts instead
-```
-
-**Reality:**
-The legacy `INode<C, S, P>` type system is STILL the primary interface used in 95% of the codebase. Specifically:
-
-| Component | Uses Legacy | Uses Unified |
-|-----------|-------------|--------------|
-| `contracts/node.ts` | ✅ Active | ❌ N/A |
-| Step definitions in `providers/*/steps/` | ✅ 100% legacy | ❌ 0% unified |
-| Step bundles in `runbooks/steps/bundles/` | ⚠️ Mixed | ⚠️ Some new code |
-| Provider exports in `providers/index.ts` | ✅ Both exported | ✅ Both exported |
-| Runbook features (`.feature` files) | N/A | N/A |
-
-**Why the discrepancy exists:**
-The migration plan (Phase 0-5) created the INFRASTRUCTURE for unified providers but did NOT migrate existing consumers. The step definitions were explicitly left for "Phase 6+" which has not been executed.
-
-**Concrete code evidence — Legacy still active:**
-
-```typescript
-// packages/client-impl/src/providers/tailscale/steps/mutating/connection.steps.ts
-// Line 10 - STILL imports the legacy provider
-import { TailscaleProvider, TAILSCALE_AUTH_KEY } from '../..'; // Go up to providers/tailscale/
-
-// Line 17 - STILL uses legacy pattern
-defineWhen('I install Tailscale', 'active', async (state) => {
-    const tailscale = state.node.use(TailscaleProvider());  // ← LEGACY
-    await tailscale.install();
-});
-```
-
-This pattern repeats across **12 step definition files** with **~60 usages** of `node.use(LegacyProvider())`.
-
----
-
-### 1.2 LIE: "CapGrant<'dry-run'> is the minimum requirement"
-
-**Documentation claims (provider-unified.ts files):**
-```typescript
-export type TailscaleRequirements =
-    | CapGrant<'dry-run'>  // ← Documentation says 'dry-run' is sufficient
-    | SecGrant<typeof TAILSCALE_AUTH_KEY>
-    | PlatGrant<'linux' | 'unknown'>;
-```
-
-**Reality:**
-The provider implementations check for MULTIPLE capabilities and branch:
-
-```typescript
-// tailscale/provider-unified.ts lines 62-73
-function createTailscaleImpl(node, config) {
-    const hasExecute = node.hasCapability('execute');
-    const hasDryRun = node.hasCapability('dry-run');
-
-    if (hasExecute) {
-        return createRealImpl(node, socketArg);  // Real execution
-    }
-
-    return createMockImpl(config.mockStrategy);  // Mock fallback
-}
-```
-
-**The actual behavior:**
-- `CapGrant<'dry-run'>` alone = Mock implementation
-- `CapGrant<'execute'>` = Real implementation
-- The type system says `dry-run` is "required" but that's the MINIMUM — many features silently return mocked data
-
-**Why this matters:**
-If you write a test expecting real execution but only authorize with `authorizeDryRun()`, you will get mock data with NO error. The provider silently falls back.
-
----
-
-### 1.3 LIE: "The README shows how to use the client"
-
-**README.md claims:**
-```typescript
-// Quick Start example
-const builder = createHybridBuilder('local')
-  .withSecret(asSecretKey('SSH_KEY'))
-  .withSecret(asSecretKey('DB_PASSWORD'));
-
-const node = await builder.authorize();
-```
-
-**Reality:**
-`createHybridBuilder` exists at `src/builder/hybrid-factory.ts` but the ACTUAL usage pattern in step definitions is completely different:
-
-```typescript
-// packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts
-// Lines 62-74 - The ACTUAL pattern used in practice
-
-When('I use the SatchelProvider to load {string}', async function (filepath: string) {
-    try {
-        // In DRY_RUN mode, use mock implementation directly
-        if (process.env.DRY_RUN === '1' || process.env.DRY_RUN === 'true') {
-            satchelProvider = new SatchelMockImpl();  // ← Direct mock instantiation!
-        } else {
-            const provider = SatchelProvider({});
-            satchelProvider = provider.attach({} as any);  // ← Cast to any!
-        }
-        await satchelProvider.load(path.resolve(process.cwd(), filepath));
-    } catch (e) {
-        lastError = e as Error;
-    }
-});
-```
-
-**Key divergences:**
-1. Steps use `process.env.DRY_RUN` checks, NOT the grant system
-2. Mock implementations are instantiated DIRECTLY, not through the provider factory
-3. `provider.attach({} as any)` is a COMMON pattern — passing an empty object with unsafe cast
-4. No `builder.authorize()` chain in most step definitions
-
----
-
-### 1.4 LIE: "GistClient and JulesClient respect DRY_RUN mode"
-
-**Implicit assumption (from architecture):**
-Clients should be mock-aware and return fake data in dry-run mode.
-
-**Reality (from session handoff):**
-```
-TypeError: fetch failed
-Error: Jules API error (401): {...}
-Error: Failed to get gist: 401
-```
-
-**The truth:**
-`GistClient` and `JulesClient` are **pure HTTP wrappers**. They have NO mock mode. They ALWAYS make real network calls.
-
-The solution applied in `jules-steps.ts`:
-```typescript
-// Lines 122-132 - EVERY step manually checks DRY_RUN
-When('I list all connected repositories', async function (this: JulesWorld) {
-    if (process.env.DRY_RUN === '1' || process.env.DRY_RUN === 'true') {
-        // Hardcoded mock data
-        this.sources = [
-            { name: 'sources/github/mock-org/mock-repo', id: 'github/mock-org/mock-repo', displayName: 'mock-repo' }
-        ];
-    } else {
-        this.sources = await this.julesClient.listSources();
-    }
-});
-```
-
-This if/else block is duplicated in EVERY step that touches these clients.
-
----
-
-### 1.5 LIE: "Mock implementations simulate errors"
-
-**Design expectation:**
-Mocks should be able to simulate failure conditions for testing error handlers.
-
-**Reality:**
```

</details>

---

### Commit: `65d91ef`

**Message**: docs: Archive cleanup - remove duplicates, migrate remaining core docs

```
Author: Shadow Runner
Date: Sun Dec 28 23:55:26 2025 -0700

docs: Archive cleanup - remove duplicates, migrate remaining core docs

Removed from archive/docs (already migrated):
- getting-started.md
- opt-in-architecture-walkthrough.md
- philosophy/pit_of_success.md
- runbooks.md
- why-01-client.md

Migrated to docs/:
- CONTRIBUTING-GHERKIN.md → docs/contributing/
- product_vision.md → docs/
- DRY_RUN.md → docs/guides/

Updated runbooks.md links to point to new CONTRIBUTING-GHERKIN location.

Remaining in archive/: research/, marketing/, requirements.md (reference only)


 archive/docs/getting-started.md                 | 142 -------------
 archive/docs/opt-in-architecture-walkthrough.md | 260 ------------------------
 archive/docs/philosophy/pit_of_success.md       |  52 -----
 archive/docs/runbooks.md                        | 167 ---------------
 archive/docs/why-01-client.md                   | 146 -------------
 docs/contributing/CONTRIBUTING-GHERKIN.md       |  88 ++++++++
 docs/guides/DRY_RUN.md                          |  50 +++++
 docs/guides/runbooks.md                         |   4 +-
 docs/product_vision.md                          | 126 ++++++++++++
 9 files changed, 266 insertions(+), 769 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/archive/docs/getting-started.md b/archive/docs/getting-started.md
deleted file mode 100644
index 07dfff7..0000000
--- a/archive/docs/getting-started.md
+++ /dev/null
@@ -1,142 +0,0 @@
-# Getting Started with Project-MSET 01 Client
-
-The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.
-
-## Core Concepts
-
-### 1. Context (`IContext`)
-The `Context` is your execution environment. It holds:
--   **Grants:** What you are allowed to do (Capabilities, Secrets, Topology).
--   **Extensions:** Pluggable behavior (ProdGuard, Secrets, Topology).
--   **Audit Trail:** A record of everything that happened.
-
-### 2. Grants (`Grant`)
-Grants are phantom types that track permissions and state at compile time.
--   `CapGrant<C>`: Capabilities (e.g., `'execute'`, `'trace'`).
--   `SecGrant<S>`: Secrets (e.g., `'SSH_KEY'`).
--   `PlatGrant<P>`: Platform (e.g., `'linux'`).
--   `TopoGrant<T>`: Topology location (e.g., `'prod-db'`).
-
-### 3. Providers (`IProvider`)
-Providers are stateless adapters that expose functionality. They attach to a context using `.use()`.
-
----
-
-## Quick Start: The Fluent API
-
-The recommended way to start is with the **Fluent API**. It provides a chainable, discoverable interface for common operations.
-
-### 1. Install
-```bash
-npm install @mset/client-fluent
-```
-
-### 2. Create a Context
-```typescript
-import { createFluentContext } from '@mset/client-fluent';
-
-// Create a chainable context with trace enabled for learning
-const ctx = createFluentContext({ trace: true });
-
-// Authorize for real execution (adds 'execute' capability)
-await ctx.authorize();
-```
-
-### 3. Chain Operations
-```typescript
-// Connect and execute in one chain
-await ctx.ssh('prod-gateway')
-         .exec('uptime');
-```
-
-### 4. Optimize for Production (Unwrap)
-When you're ready to deploy to production, use `unwrap()` to generate explicit, tree-shakable code.
-```typescript
-import { unwrap } from '@mset/client-fluent';
-console.log(unwrap(ctx));
-```
-
----
-
-## Detailed Concepts (The "Explicit" API)
-
-Under the hood, the Fluent API uses the core **Explicit Composition** pattern. This is what you'll use for building complex, optimized production systems.
-
-### 1. Context (`IContext`)
-The `Context` is your execution environment. It holds:
--   **Grants:** What you are allowed to do (Capabilities, Secrets, Topology).
--   **Extensions:** Pluggable behavior (ProdGuard, Secrets, Topology).
--   **Audit Trail:** A record of everything that happened.
-
-### 2. Create a Core Context
-```typescript
-import { createContext } from '@mset/client';
-
-// Start with a fresh context (Trace-only by default)
-const ctx = createContext();
-```
-
-### 3. Use Providers
-Providers are stateless adapters. Attach them to any context.
-```typescript
-import { ShellProvider } from '@mset/provider-shell';
-
-// Use the shell provider
-const shell = ctx.use(ShellProvider);
-
-// Run a command
-await shell.exec('echo "Hello World"');
-```
-
----
-
-## Advanced Workflows
-
-### Context Switching (SSH)
-
-Use `SshProvider` to spawn a new context on a remote host.
-
-```typescript
-import { SshProvider } from '@mset/provider-ssh';
-
-// Connect to a remote host
-const remote = await ctx.use(SshProvider).connect('user@host');
-
-// 'remote' is a NEW context with:
-// - TopoGrant<'host'>
-// - PlatGrant<'linux'> (default)
-// - ResourceGrant<'ssh-connection'>
-
-// Run commands on the remote host
-await remote.use(ShellProvider).exec('uptime');
-```
-
-### Container Orchestration
-
-Use `DockerComposeProvider` or `KubernetesProvider`.
-
-```typescript
-import { DockerComposeProvider } from '@mset/provider-docker-compose';
-
-const compose = ctx.use(DockerComposeProvider);
-
-await compose.up('/app/stack');
-const logs = await compose.logs('/app/stack', 'web');
-```
-
-### Secret Resolution
-
-Use `ctx.resolveSecret()` (requires `SecretsExtension`).
-
-```typescript
-const apiKey = await ctx.resolveSecret('API_KEY');
-```
-
----
-
-## Best Practices
-
-1.  **Trace by Default:** Develop and test in trace mode. Only authorize execution when ready.
-2.  **Use Extensions:** Keep the core light. Add `ProdGuard` for safety and `Secrets` for configuration.
-3.  **Type Safety:** Rely on TypeScript to enforce grant requirements. Avoid `as any`.
-4.  **Audit:** Use `ctx.audit` to inspect what happened during execution.
diff --git a/archive/docs/opt-in-architecture-walkthrough.md b/archive/docs/opt-in-architecture-walkthrough.md
deleted file mode 100644
index 623fd27..0000000
--- a/archive/docs/opt-in-architecture-walkthrough.md
+++ /dev/null
@@ -1,260 +0,0 @@
-# Opt-In Architecture Refactoring Walkthrough
-
-This document summarizes the foundation refactoring completed to implement the opt-in architecture pattern across the `@mset` system.
-
-## Overview
-
-The goal was to create a **lightweight, rock-solid foundation** where all optional features are truly opt-in. This follows the philosophy: *"If something can be optional, it MUST be optional."*
-
-## Commits
-
-| Phase | Commit | Description |
-|-------|--------|-------------|
-| Phase 2 | `5742b34` | Extract introspection → `@mset/grants-info` |
-| Phase 3 | `112b600` | Decouple audit → Visitor pattern |
-| Phase 4 | `f8b2dce` | TraceExecutor → `@mset/exec-trace` |
-| Phase 5 | `13351e2` | Add IContextExtension interface |
-
-## Results
-
-### Package Size Reduction
-
-| Package | Before | After | Reduction |
-|---------|--------|-------|-----------|
-| `@mset/grants` | 538 LOC | ~275 LOC | 49% |
-| `@mset/context` | 469 LOC | ~220 LOC | 53% |
-| `@mset/executor` | 187 LOC | ~150 LOC | 20% |
-| **Total Fundamental** | **1,194 LOC** | **~645 LOC** | **46%** |
-
-### Dependency Graph (After)
-
-```
-@mset/grants (0 deps) ← PURE TYPES
-    │
-    ├─→ @mset/grants-info (collaborator)
-    │
-    └─→ @mset/executor (0 optional deps) ← INTERFACE ONLY
-            │
-            └─→ @mset/context (0 optional deps) ← VISITOR/EXTENSION PATTERNS
-                    │
-                    ├─→ @mset/audit (opt-in via AuditVisitor)
-                    ├─→ @mset/exec-* (opt-in executor implementations)
-                    └─→ Extensions (opt-in via IContextExtension)
-```
-
-### Test Results
-
-- **25 packages** (up from 23)
-- **~295 tests** all passing
-
----
-
-## Design Patterns Implemented
-
-### 1. Collaborator Pattern (R-OPT-04)
-
-**Problem:** Runtime introspection was bundled in `@mset/grants`, bloating a fundamental package.
-
-**Solution:** Move introspection to `@mset/grants-info` - a collaborator package that works WITH grants FROM OUTSIDE.
-
-```typescript
-// Before
-import { getTopologyPath } from '@mset/grants';
-
-// After
-import { getTopologyPath } from '@mset/grants-info';
-```
-
----
-
-### 2. Visitor Pattern (R-OPT-03)
-
-**Problem:** Context had a hard dependency on `@mset/audit`.
-
-**Solution:** `Observer` interface allows audit to observe events without coupling.
-
-```typescript
-// Context emits events via visitors
-export interface Observer {
-    onAssertGrant?(contextId: string, grant: Grant): void;
-    onSpawn?(parentId: string, childId: string): void;
-    onUse?(contextId: string, providerName: string): void;
-    onClose?(contextId: string): void;
-}
-
-// Opt-in audit
-import { AuditVisitor } from '@mset/audit';
-const ctx = createContext().registerVisitor(new AuditVisitor());
-```
-
----
-
-### 3. Extension Pattern (R-OPT-05)
-
-**Problem:** Features like topology-aware spawning were not possible without core changes.
-
-**Solution:** `IContextExtension` interface allows pluggable features.
-
-```typescript
-export interface IContextExtension {
-    readonly name: string;
-    onSpawnRequest?(nodeId: string): Promise<SpawnOptions<Grant> | null>;
-    onSecretResolve?(key: string): Promise<string | null>;
-    beforeUse?(providerName: string): void;
-}
-
-// Opt-in topology extension
-class TopologyExtension implements IContextExtension {
-    name = 'topology';
-    
-    async onSpawnRequest(nodeId: string) {
-        const path = this.graph.findPath('local', nodeId);
-        return { add: path.map(p => topoGrant(p.node.id)) };
-    }
-}
-
-const ctx = createContext().extend(new TopologyExtension(graph));
-```
-
-### 4. Implemented Extensions
-
-We implemented three key extensions to demonstrate the power of the `IContextExtension` interface:
-
-#### ProdGuardExtension (`@mset/prod-guard`)
--   **Hook:** `beforeUse`
--   **Function:** Intercepts provider usage to enforce production safety checks.
--   **Logic:** Checks if the context has `prodAuth` grant before allowing dangerous providers in production environments.
-
-#### SecretsExtension (`@mset/context-secrets`)
--   **Hook:** `onSecretResolve`
--   **Function:** Bridges `IContext` with `@mset/secrets`.
--   **Logic:** Delegates `ctx.resolveSecret(key)` calls to a configured `ISecretProvider` or `SecretProviderChain`.
-
-#### TopologyExtension (`@mset/context-topology`)
--   **Hook:** `onSpawnRequest`
--   **Function:** Enables topology-aware spawning.
--   **Logic:** Intercepts `ctx.spawn(nodeId)`, calculates the path using `@mset/topology` graph, and adds necessary `topoGrant` and `envGrant` to the child context.
-
----
-
-## New Packages
-
-| Package | Purpose | Size |
-|---------|---------|------|
-| `@mset/grants-info` | Grant introspection (collaborator) | ~186 LOC |
-| `@mset/exec-trace` | TraceExecutor implementation | ~40 LOC |
-| `@mset/prod-guard` | Production safety extension | ~114 LOC |
-| `@mset/context-secrets` | Secrets resolution extension | ~40 LOC |
-| `@mset/context-topology` | Topology-aware spawn extension | ~60 LOC |
-
----
-
-## Breaking Changes
-
-### @mset/grants
-- Introspection functions removed (use `@mset/grants-info`)
-
-### @mset/context
-- `ctx.audit` removed (use `AuditVisitor`)
-- `ctx.parentAudit` removed (use `ctx.parentId`)
-- Added `ctx.registerVisitor()` and `ctx.visitors`
-- Added `ctx.extend()` and `ctx.extensions`
-
-### @mset/executor
-- `TraceExecutor` removed (use `@mset/exec-trace`)
-- `selectExecutor()` returns `undefined` if no match (was TraceExecutor)
-- No executors auto-registered
-
----
-
-## Consumer Impact
-
-Most consumers import from `@mset/client`, which re-exports everything:
-
-```typescript
-import {
-    createContext,
-    AuditVisitor,
-    TraceExecutor,
-    IContextExtension,
-} from '@mset/client';
-```
-
-For consumers of individual packages, update imports as shown above.
-
----
-
-## Summary
-
-The foundation is now:
-
-1. **Minimal** - ~645 LOC in fundamental packages (46% reduction)
-2. **Zero optional deps** - No hard coupling to optional features
-3. **Extensible** - Visitor and Extension patterns for pluggability
-4. **Type-safe** - All patterns preserve full TypeScript type inference
-
----
-
-## Layered Defaults: The Pit of Success
-
-While the architecture is opt-in, we also ensure the **default path is the best path** via layered defaults:
-
-### The Problem
-
-If agents have to remember to opt-in to good features, they'll forget — and have a worse experience.
-
-### The Solution: Batteries Included Client
-
-```
-Layer 0 (Pure/Minimal):
-├── @mset/context             ← Core only, no extras
-├── @mset/agent-errors        ← Rich diagnostic errors
-├── @mset/extension-registry  ← Programmatic discovery
-
-Layer 1 (Batteries Included):
-└── @mset/client              ← Auto-configures everything
-```
-
-### How It Works
-
-When you import from `@mset/client`, it auto-registers built-in extensions:
-
-```typescript
-// This happens automatically on import:
-registerExtension({ name: 'topology', ... });
-registerExtension({ name: 'secrets', ... });
-registerExtension({ name: 'prod-guard', ... });
-```
-
-### Agent-First Packages
-
-| Package | Purpose |
-|---------|---------|
-| `@mset/agent-errors` | Rich `AgentDiagnosticError` with suggestions |
-| `@mset/extension-registry` | `listExtensions()`, `hasExtension()` for discovery |
-
-### The Pit in Action
-
-```typescript
-// Agent uses @mset/client — falls into pit of success
-import { createContext, listExtensions, AgentDiagnosticError } from '@mset/client';
-
-// All extensions already registered
-listExtensions(); // [{ name: 'topology', ... }, { name: 'secrets', ... }, ...]
-
-// Rich errors with suggestions
-try {
-    await ctx.spawn('nonexistent');
-} catch (e) {
-    // e.message includes diagnostics and suggestions
-}
-```
-
-### For Power Users
-
-```typescript
-// Minimalist imports individual packages — opts OUT of batteries
-import { createContext } from '@mset/context';
-import { AgentDiagnosticError } from '@mset/agent-errors';
-// No auto-registration, no extras
-```
diff --git a/archive/docs/philosophy/pit_of_success.md b/archive/docs/philosophy/pit_of_success.md
deleted file mode 100644
index 9139a15..0000000
--- a/archive/docs/philosophy/pit_of_success.md
+++ /dev/null
@@ -1,52 +0,0 @@
-# The Pit of Success: Project-MSET 01 Ethos
-
-> "The Pit of Success: in stark contrast to a summit, a peak, or a journey across a desert to find victory through many trials and surprises, we want our customers to simply fall into winning practices by using our platform and frameworks. To the extent that they make it hard to get into trouble, we fail." — Brad Abrams
-
-## The Project-MSET 01 Philosophy
-
-Project-MSET 01 is built on a singular foundational principle: **Ergonomic Safety**.
-
-We believe that infrastructure management has historically been a "Summit of Success"—a difficult climb requiring years of expertise. Project-MSET 01 aims to invert this topology.
-
-### 1. Opt-In Complexity
-
-Start simple. Add complexity only when you need it.
-
--   **Zero Config Start**: A fresh `Context` is safe and simple.
--   **Pay for what you use**: Don't need secrets? Don't import the `SecretsExtension`. Don't need topology? Don't import `TopologyExtension`.
--   **No "Magic"**: Everything is explicit.
-
-### 2. Type-State Security
-
-In the era of AI Agents, type safety is not just a developer convenience—it is a safety requirement.
-
--   **Compile-Time Verification**: You literally cannot call `.exec()` until you have proven you have the right grants.
--   **Intellisense as Documentation**: The API itself teaches you how to use it.
--   **Phantom Types**: `IContext<CapGrant<'execute'>>` is a different type from `IContext<never>`.
-
-### 3. Trace by Default
-
-The safest code is code that doesn't run.
-
--   **Default Mode**: By default, all operations are traced, not executed.
--   **Audit Trail**: You can see exactly what *would* have happened.
--   **Confidence**: Run your production deployment script in trace mode first. If the audit log looks right, then authorize execution.
-
-### 4. The "Satchel" (Lazy Secrets)
-
-We reject the "Environment Variable Soup" anti-pattern. Secrets should be:
-
--   **Contextual**: Only injected where needed.
--   **Just-in-Time**: Resolved only at the moment of execution.
--   **Traceable**: We should know exactly which vault provided which key.
-
-### 5. The "Aji" (Taste)
-
-While we provide a "Pit of Success," we do not build a prison.
-
--   **Escape Hatches**: You can always drop down to raw execution if the high-level abstractions don't fit.
--   **Transparency**: The system logs exactly what it is doing (e.g., the exact SSH command generated), so you never feel "magic" is happening behind your back.
-
-## Conclusion
-
-Project-MSET 01 is not just a tool; it is an opinionated workflow designed to make the *right* way the *easiest* way. By falling into the Project-MSET 01 ecosystem, you fall into a world of type-safe, secure, and discoverable infrastructure management.
diff --git a/archive/docs/runbooks.md b/archive/docs/runbooks.md
deleted file mode 100644
index dcd53a5..0000000
--- a/archive/docs/runbooks.md
+++ /dev/null
@@ -1,167 +0,0 @@
-# Gherkin Runbooks: Living Documentation
-
-> **"Documentation that executes, runbooks that compose"**
-
-Project-MSET 01 uses Gherkin feature files as **executable runbooks** — living documentation that both humans and AI agents can compose, version control, and execute.
-
----
-
-## Why Runbooks?
-
-| Traditional Runbooks | Gherkin Runbooks |
-|---------------------|------------------|
-| Become stale as systems change | **Execute directly** — always accurate |
-| Written once, rarely updated | **Version-controlled** with the code |
-| Read by humans only | **Composable by AI agents** |
-| Require manual interpretation | **Machine-readable** step library |
-
----
-
-## Quick Start
-
-### Run All Runbooks
```

</details>

---

