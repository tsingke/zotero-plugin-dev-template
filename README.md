<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/your-name/zotero-plugin-template/main/.github/banner-dark.svg">
    <img src="https://raw.githubusercontent.com/your-name/zotero-plugin-template/main/.github/banner-light.svg" alt="Zotero Plugin Template" width="640">
  </picture>
</p>

<h3 align="center">
  🧩 Modern Zotero Plugin Development Template
</h3>

<p align="center">
  <em>TypeScript · esbuild · Zotero 7–10 · Rapid-release ready</em>
</p>

<p align="center">
  <a href="#-quick-start"><img src="https://img.shields.io/badge/Quick_Start-5_minutes-34a853?style=flat-square" alt="Quick Start"></a>
  <a href="#-features"><img src="https://img.shields.io/badge/Features-8_modules-1a73e8?style=flat-square" alt="Features"></a>
  <a href="https://www.zotero.org/support/dev/client_coding/plugin_development"><img src="https://img.shields.io/badge/Zotero-7_|_8_|_9_|_10-cc2936?style=flat-square&logo=zotero&logoColor=white" alt="Zotero"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7+-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://github.com/your-name/zotero-plugin-template/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-f5a623?style=flat-square" alt="License"></a>
</p>

<p align="center">
  <b>
    <a href="#-quick-start">Quick Start</a> ·
    <a href="#-features">Features</a> ·
    <a href="#-architecture">Architecture</a> ·
    <a href="#-api-reference">API</a> ·
    <a href="#-development-workflow">Workflow</a> ·
    <a href="#-publishing">Publishing</a>
  </b>
</p>

---

A production-ready **Zotero plugin scaffold** built for the [rapid-release era](https://forums.zotero.org/discussion/129153/a-faster-release-cycle-for-zotero).  
Write your plugin logic in **TypeScript**, build with **esbuild** in milliseconds, and ship with confidence across **Zotero 7, 8, 9, and 10**.

---

## ✨ Features

<table>
  <tr>
    <td width="50%">
      <h4>⚡ TypeScript First</h4>
      Full type safety with <a href="https://github.com/windingwind/zotero-types"><code>zotero-types</code> v4</a>. Get IDE autocomplete, inline docs, and catch API mismatches at compile time — not at 2 AM after a Zotero update.
    </td>
    <td width="50%">
      <h4>🏎️ Millisecond Builds</h4>
      Powered by <a href="https://esbuild.github.io/">esbuild</a>. Production builds complete in <strong>~10 ms</strong> with tree-shaking, minification, and optional inline sourcemaps for debugging.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h4>📐 Modular Architecture</h4>
      Clean separation of concerns: lifecycle orchestration, preferences, notifiers, and UI management each live in their own module. Easy to extend, easy to test.
    </td>
    <td width="50%">
      <h4>🌐 Built-in Localization</h4>
      Ships with <strong>English</strong> and <strong>Chinese (中文)</strong> <a href="https://projectfluent.org/">Fluent</a> locale files. Follows Zotero's standard i18n patterns — add more languages by dropping in <code>.ftl</code> files.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h4>🔌 Zotero 8+ Official APIs</h4>
      Uses <code>MenuManager</code>, <code>ItemTreeManager</code>, <code>ItemPaneManager</code>, and <code>Reader.registerEventListener</code> where possible. These sandboxed APIs stay stable across Zotero's faster release cycle.
    </td>
    <td width="50%">
      <h4>📦 CI/CD Ready</h4>
      GitHub Actions workflow builds, packages <code>.xpi</code>, generates <code>update.json</code> with SHA-256, and creates a GitHub Release on every <code>git tag</code> push.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h4>🔄 Hot Reload Compatible</h4>
      Develop with <code>-purgecaches</code> and a source-file proxy — no need to repack <code>.xpi</code> on every change. Integrates with <code>zotero-plugin-scaffold</code> for auto-reload.
    </td>
    <td width="50%">
      <h4>🧪 Battle-tested Patterns</h4>
      Based on patterns from <a href="https://github.com/windingwind/zotero-pdf-translate">PDF Translate</a>, <a href="https://github.com/windingwind/zotero-better-notes">Better Notes</a>, and the official <a href="https://github.com/zotero/make-it-red">Make It Red</a> sample — plugins collectively used by hundreds of thousands of researchers.
    </td>
  </tr>
</table>

---

## 🚀 Quick Start

Get your first Zotero plugin running in **5 minutes**.

### Prerequisites

- **Node.js** 20+ and npm
- **Zotero** 7 or later ([download](https://www.zotero.org/download/))

### 1. Create your plugin repo

```bash
# Clone this template
git clone https://github.com/your-name/my-zotero-plugin.git
cd my-zotero-plugin

# Install dependencies
npm install

# Build the plugin (verifies everything works)
npm run build
```

### 2. Customize plugin metadata

Edit these files to match your plugin:

| File | What to change | Example |
|------|---------------|---------|
| `addon/manifest.json` | Plugin identity | `"id": "my-plugin@example.com"` |
| `package.json` | npm package info | `"name": "my-zotero-plugin"` |
| `addon/locale/en-US/plugin.ftl` | English UI strings | Change greeting messages |
| `addon/locale/zh-CN/plugin.ftl` | Chinese UI strings | Change greeting messages |

**Important:** The `manifest.json` `id` must be unique — convention is `your-plugin@your-domain`.

### 3. Load from source (development mode)

Instead of reinstalling an `.xpi` after every change, point Zotero directly at your source directory.

```bash
# 1. Close Zotero

# 2. Find your Zotero profile directory:
#    macOS:   ~/Zotero/Profiles/<random>.default/
#    Windows: %APPDATA%\Zotero\Zotero\Profiles\<random>.default/
#    Linux:   ~/.zotero/zotero/<random>.default/

# 3. In the 'extensions' subdirectory, create a file named after your plugin ID:
echo '/absolute/path/to/my-zotero-plugin/addon' > \
  /path/to/profile/extensions/my-plugin@example.com

# 4. Delete these lines from prefs.js (forces Zotero to re-read extensions):
#    extensions.lastAppBuildId
#    extensions.lastAppVersion

# 5. Start Zotero with dev flags:
/path/to/zotero -purgecaches -ZoteroDebugText -jsconsole -p zotero-dev
```

> 💡 **Pro tip:** Use a **separate Zotero profile** for development to protect your real library. See [Multiple Profiles](https://www.zotero.org/support/kb/multiple_profiles).

### 4. Verify it works

1. Open Zotero → **Tools → Plugins** — you should see "My Plugin" listed
2. Open **Help → Debug Output Logging → View Output**
3. Select an item in your library, right-click → **My Plugin → Say Hello**
4. Check the debug output for `[MyPlugin]` log messages

---

## 🧠 Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         ZOTERO APPLICATION                               │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │  manifest.json  ──►  bootstrap.js  ──►  content/plugin.js        │   │
│  │                      (entry point)      (compiled bundle)         │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                    ┌───────────────┴───────────────┐                     │
│                    ▼                               ▼                     │
│  ┌─────────────────────────┐     ┌──────────────────────────────┐       │
│  │      PluginCore          │     │    Window Event Handlers     │       │
│  │  ┌─────────────────────┐ │     │                              │       │
│  │  │ PrefsManager        │ │     │  onMainWindowLoad  ──► add  │       │
│  │  │   get / set / watch │ │     │  onMainWindowUnload ──► rm  │       │
│  │  └─────────────────────┘ │     │                              │       │
│  │  ┌─────────────────────┐ │     │  addToAllWindows()           │       │
│  │  │ NotifierManager     │ │     │  removeFromAllWindows()      │       │
│  │  │   item/collection   │ │     └──────────────────────────────┘       │
│  │  └─────────────────────┘ │                                           │
│  │  ┌─────────────────────┐ │     ┌──────────────────────────────┐       │
│  │  │ UIManager           │ │     │      Zotero Internal APIs     │       │
│  │  │   MenuManager       │─┼────►│  registerMenu()              │       │
│  │  │   ItemTreeManager   │─┼────►│  registerColumn()            │       │
│  │  │   PreferencePanes   │─┼────►│  register()                  │       │
│  │  │   Fluent i18n       │ │     │  insertFTLIfNeeded()         │       │
│  │  └─────────────────────┘ │     └──────────────────────────────┘       │
│  └─────────────────────────┘                                             │
└─────────────────────────────────────────────────────────────────────────┘
```

### Module Responsibilities

| Module | File | Role | Zotero API Used |
|--------|------|------|----------------|
| **Entry** | `bootstrap.js` | Lifecycle bridge: forwards `startup`/`shutdown`/`install`/`uninstall`/`onMainWindowLoad`/`onMainWindowUnload` to the compiled bundle | `Services.scriptloader.loadSubScript()` |
| **Core** | `src/core.ts` | Orchestrator: initializes all sub-modules, manages resource cleanup order | — |
| **Preferences** | `src/prefs.ts` | Typed wrapper for Zotero.Prefs: get, set, observe, unobserve | `Zotero.Prefs.get()`, `.set()`, `.registerObserver()` |
| **Notifier** | `src/notifier.ts` | Zotero event observer: listens for item/collection add/modify/delete | `Zotero.Notifier.registerObserver()` |
| **UI** | `src/ui.ts` | Menu items, custom columns, preference pane, Fluent i18n | `MenuManager`, `ItemTreeManager`, `PreferencePanes` |
| **Utils** | `src/utils.ts` | Logging, DOM helpers, async utilities | `Zotero.debug()`, `Zotero.getMainWindows()` |

---

## 📖 API Reference

### Preferences (`src/prefs.ts`)

```typescript
import { prefs, PREFS } from './prefs';

// Read a preference (with default)
const enabled = prefs.get(PREFS.ENABLED, true);
const greeting = prefs.get(PREFS.GREETING, 'Hello!');

// Write a preference
prefs.set(PREFS.DEBUG, true);

// Watch for changes
const sym = prefs.observe(PREFS.ENABLED, (newVal: boolean) => {
  Zotero.debug(`Enabled changed to: ${newVal}`);
});

// Stop watching
prefs.unobserve(sym);

// Clean up all observers (call in shutdown)
prefs.unobserveAll();
```

### Notifier (`src/notifier.ts`)

```typescript
import { notifier } from './notifier';

// Register an observer
const id = notifier.register(
  (event, type, ids, extraData) => {
    // event: 'add' | 'modify' | 'delete' | 'move' | ...
    // type:  'item' | 'collection' | 'tag' | 'file' | ...
    if (type === 'item' && event === 'add') {
      Zotero.debug(`${ids.length} new items added`);
    }
  },
  ['item', 'collection'],  // what to observe
  'my-observer'             // debug label
);

// Unregister
notifier.unregister(id);

// Clean up all (call in shutdown)
notifier.unregisterAll();
```

### Custom Menus (`src/ui.ts`)

```typescript
import { registerCustomMenu, unregisterMenu } from './ui';

// Register (Zotero 8+)
const menuID = registerCustomMenu('my-plugin@example.com');

// Unregister
unregisterMenu(menuID);
```

Available menu targets:

| Target | Location |
|--------|----------|
| `main/library/item` | Right-click on items |
| `main/library/collection` | Right-click on collections |
| `main/menubar/tools` | Tools menu in menubar |
| `main/menubar/edit` | Edit menu in menubar |
| `main/tab` | Right-click on tabs |
| `reader/menubar/view` | View menu in reader window |
| `itemPane/info/row` | Item pane info rows |

### Custom Columns (`src/ui.ts`)

```typescript
// Register a column
const dataKey = await registerCustomColumn('my-plugin@example.com');
// Produces a new column in Zotero's item list

// Or register directly:
await Zotero.ItemTreeManager.registerColumn({
  dataKey: 'my-column',
  label: 'My Column',
  pluginID: 'my-plugin@example.com',
  dataProvider: (item) => item.getField('extra') || '',
});
```

---

## 🛠️ Development Workflow

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Development build with inline sourcemaps |
| `npm run build` | Production build (minified, 5 KB) |
| `npm run pack` | Build + package `.xpi` |
| `npm run release` | Full release: build + package + SHA-256 + `update.json` |
| `npm run typecheck` | TypeScript type checking without emitting files |
| `npm run lint` | Lint source files |

### Build Pipeline

```
src/*.ts  ──►  esbuild (bundle + tree-shake + minify)  ──►  addon/content/plugin.js
                                                                    │
                                                                    ▼
                                                        addon/content/build-info.json
```

### Debugging

| Method | How | What it gives you |
|--------|-----|-------------------|
| **Debug Output** | `Zotero.debug("msg")` | Output in **Help → Debug Output Logging → View Output** |
| **Run JavaScript** | **Tools → Developer → Run JavaScript** | Interactive REPL for testing Zotero API calls |
| **DevTools** | Launch with `-jsdebugger` flag | Full Firefox Browser Toolbox: DOM inspector, debugger, network panel |
| **Error Console** | Launch with `-jsconsole` | Console showing all errors and warnings |

```bash
# Full debug launch
/path/to/zotero -purgecaches -ZoteroDebugText -jsdebugger -jsconsole -p zotero-dev
```

### Testing API Snippets

Use Zotero's built-in **Run JavaScript** window (Tools → Developer → Run JavaScript):

```javascript
// Get selected items
var items = ZoteroPane.getSelectedItems();
items.length;

// Search items by tag
var s = new Zotero.Search();
s.libraryID = Zotero.Libraries.userLibraryID;
s.addCondition('tag', 'contains', 'methodology');
var ids = await s.search();
ids.length;

// Create an item
var item = new Zotero.Item('journalArticle');
item.setField('title', 'My Test Article');
item.setCreators([{
  firstName: 'Test', lastName: 'Author', creatorType: 'author'
}]);
await item.saveTx();
```

---

## 📦 Publishing

### Manual Release

```bash
npm run release
```

Produces in `dist/`:

```
dist/
├── my-plugin-0.1.0.xpi    ← Installable plugin package
└── update.json             ← Auto-update manifest
```

### Automated CI/CD (GitHub Actions)

Push a git tag and let the workflow do the rest:

```bash
git tag v0.1.0
git push origin v0.1.0
```

What happens automatically:
1. ✅ Checkout code
2. ✅ Install dependencies
3. ✅ Build production bundle
4. ✅ Package `.xpi` with SHA-256 hash
5. ✅ Generate `update.json`
6. ✅ Create GitHub Release with artifacts

### Auto-Update Configuration

In `addon/manifest.json`, set `update_url` to point to your published `update.json`:

```json
{
  "applications": {
    "zotero": {
      "id": "my-plugin@example.com",
      "update_url": "https://github.com/your-name/my-zotero-plugin/releases/latest/download/update.json"
    }
  }
}
```

Zotero will automatically check for updates and prompt users to upgrade.

---

## 🔄 Zotero Version Compatibility

This template supports the entire Zotero 7–10 spectrum:

| Zotero | Status | Notes |
|--------|--------|-------|
| **7** | ✅ Compatible | Falls back to manual DOM injection where official APIs unavailable |
| **8** | ✅ Fully compatible | Uses `MenuManager`, `ItemTreeManager`, `Reader` APIs |
| **9** | ✅ Fully compatible | No known breaking changes from Zotero 8 |
| **10** | ✅ Beta compatible | `strict_max_version` set to `10.*`; verified with beta builds |

### Key Migration Facts

| Change | Zotero 7 | Zotero 8 | Zotero 9+ |
|--------|----------|----------|-----------|
| Custom menus | Manual DOM | `MenuManager.registerMenu()` | Same as 8 |
| Custom columns | Not available | `ItemTreeManager.registerColumn()` | Same as 8 |
| Preference panes | Global scope | Isolated scope (use `window.var`) | Same as 8 |
| Button labels | Attribute | `label` property | Same as 8 |
| Import system | JSM/ChromeUtils | ESM (`.mjs`) | Same as 8 |
| Promises | Bluebird | Native Promise | Same as 8 |
| Localization | DTD/Properties | Fluent (`.ftl`) | Same as 8 |

---

## ⚠️ Common Pitfalls

<table>
  <tr>
    <th>❌ Don't</th>
    <th>✅ Do</th>
  </tr>
  <tr>
    <td>

```javascript
// Browser APIs — NOT supported in Zotero
localStorage.setItem('key', 'val');
sessionStorage.setItem('key', 'val');
```

</td>
    <td>

```javascript
// Use Zotero's preference system
Zotero.Prefs.set('extensions.myplugin.key', 'val', true);
```

</td>
  </tr>
  <tr>
    <td>

```javascript
// Manual DOM injection (fragile)
document.querySelector('#menu_viewPopup')
  .appendChild(menuitem);
```

</td>
    <td>

```javascript
// Official API (stable across versions)
Zotero.MenuManager.registerMenu({ ... });
```

</td>
  </tr>
  <tr>
    <td>

```javascript
// Bluebird instance methods
Zotero.Promise.map(items, fn);
promise.isPending();
```

</td>
    <td>

```javascript
// Native Promise
Promise.all(items.map(fn));
// Rewrite pending logic with state flags
```

</td>
  </tr>
</table>

---

## 📁 Project Structure

```
zotero-plugin-template/
│
├── addon/                              # ⬦ Plugin root (packaged as .xpi)
│   ├── manifest.json                   #   Plugin manifest (required)
│   ├── bootstrap.js                    #   Lifecycle entry point (required)
│   ├── prefs.js                        #   Default preferences
│   ├── prefs.xhtml                     #   Preferences UI panel
│   ├── locale/
│   │   ├── en-US/plugin.ftl            #   English translations
│   │   └── zh-CN/plugin.ftl            #   中文翻译
│   └── content/
│       ├── plugin.js                   #   Compiled bundle (auto-generated)
│       └── build-info.json             #   Build metadata (auto-generated)
│
├── src/                                # ⬦ TypeScript source
│   ├── index.ts                        #   Entry — creates PluginHook
│   ├── core.ts                         #   Core — lifecycle orchestrator
│   ├── prefs.ts                        #   Preferences manager
│   ├── notifier.ts                     #   Notifier observer
│   ├── ui.ts                           #   UI injection (menus, columns)
│   └── utils.ts                        #   Utilities (logging, helpers)
│
├── scripts/                            # ⬦ Build tooling
│   ├── build.mjs                       #   esbuild bundler
│   └── release.mjs                     #   XPI packaging + update manifest
│
├── .github/workflows/
│   └── release.yml                     # ⬦ CI/CD auto-release
│
├── package.json                        # ⬦ Dependencies & scripts
├── tsconfig.json                       # ⬦ TypeScript configuration
└── README.md                           # ⬦ This file
```

---

## 🧩 Extending the Template

### Adding a Reader Event Handler

```typescript
// In src/ui.ts or a new module
Zotero.Reader.registerEventListener(
  'renderTextSelectionPopup',
  (event) => {
    const { reader, doc, params, append } = event;
    const container = doc.createElement('div');
    container.textContent = 'Custom popup content';
    append(container);
  },
  'my-plugin@example.com'
);
```

### Adding an Item Pane Section

```typescript
Zotero.ItemPaneManager.registerSection({
  paneID: 'my-section',
  pluginID: 'my-plugin@example.com',
  header: {
    l10nID: 'my-section-header',
  },
  sidenav: {
    l10nID: 'my-section-header',
  },
  onRender: ({ body, item }) => {
    body.textContent = `Item #${item.id} details go here`;
  },
});
```

### Using Zotero Plugin Toolkit

For advanced UI helpers, add the [Zotero Plugin Toolkit](https://github.com/windingwind/zotero-plugin-toolkit):

```bash
npm install zotero-plugin-toolkit
```

```typescript
import { ZoteroToolkit } from 'zotero-plugin-toolkit';
const ztoolkit = new ZoteroToolkit();
ztoolkit.basicOptions.api.pluginID = 'my-plugin@example.com';
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. Create a **feature branch**: `git checkout -b feat/my-idea`
3. **Commit** your changes: `git commit -am 'feat: add my feature'`
4. **Push** to the branch: `git push origin feat/my-idea`
5. Open a **Pull Request**

### Development Conventions

- Follow existing code style (2-space indent, semicolons)
- Add Fluent locale entries for new UI strings
- Keep `bootstrap.js` minimal — all logic goes in `src/`
- Use the official Zotero API where available over manual DOM manipulation

---

## 📚 Resources

| Category | Resource | Link |
|----------|----------|------|
| **Official Docs** | Plugin Development Guide | https://www.zotero.org/support/dev/client_coding/plugin_development |
| **Official Docs** | Zotero 8 for Developers | https://www.zotero.org/support/dev/zotero_8_for_developers |
| **Official Docs** | JavaScript API | https://www.zotero.org/support/dev/client_coding/javascript_api |
| **Third-party** | Dev Docs for Zotero Plugin | https://windingwind.github.io/doc-for-zotero-plugin-dev/ |
| **Third-party** | Zotero Plugin Template (wind) | https://github.com/windingwind/zotero-plugin-template |
| **Third-party** | Zotero Plugin Toolkit | https://github.com/windingwind/zotero-plugin-toolkit |
| **Third-party** | zotero-types (TS types) | https://github.com/windingwind/zotero-types |
| **Third-party** | Zotero Plugin Scaffold | https://github.com/northword/zotero-plugin-scaffold |
| **Third-party** | MCP Dev Server (AI-assisted) | https://github.com/introfini/mcp-server-zotero-dev |
| **Samples** | Make It Red (official) | https://github.com/zotero/make-it-red |
| **Samples** | PDF Translate | https://github.com/windingwind/zotero-pdf-translate |
| **Samples** | zotero-format-metadata | https://github.com/northword/zotero-format-metadata |
| **Community** | Developer Mailing List | https://groups.google.com/g/zotero-dev |
| **Community** | Zotero-Chinese Plugin Hub | https://zotero-chinese.com/plugins/ |
| **Reference** | Zotero Source Code | https://github.com/zotero/zotero |
| **Reference** | Fluent Syntax Guide | https://projectfluent.org/ |
| **Reference** | Searchfox (Mozilla API) | https://searchfox.org/ |

---

## 📄 License

This template is open source under the **MIT License**.

---

<p align="center">
  Made with ❤️ for the Zotero plugin developer community.<br>
  <sub>Built for Zotero 7–10 · Works on macOS, Windows, and Linux</sub>
</p>
