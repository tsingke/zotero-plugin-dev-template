/**
 * src/core.ts — 插件核心类
 *
 * 定义了整个插件的生命周期和主要功能。
 * 所有功能模块在此组合。
 *
 * ┌─────────────────────────────────────────────┐
 * │              PluginCore                      │
 * ├─────────────────────────────────────────────┤
 * │  lifecycle: startup / shutdown / install     │
 * │  window: onMainWindowLoad / onMainWindowUnload│
 * │  features:                                   │
 * │    ├─ prefs (Zotero.Prefs 封装)              │
 * │    ├─ notifier (条目变更观察)                  │
 * │    ├─ menu (Zotero.MenuManager)              │
 * │    └─ column (Zotero.ItemTreeManager)         │
 * └─────────────────────────────────────────────┘
 */

import { log, error } from './utils';
import { prefs, PREFS } from './prefs';
import { notifier } from './notifier';
import {
  registerCustomMenu,
  unregisterMenu,
  registerCustomColumn,
  unregisterColumn,
  insertFluent,
  removeFluent,
  registerPreferencePane,
} from './ui';

/**
 * 插件核心类。
 * 管理所有子模块的生命周期和资源清理。
 */
export class PluginCore {
  // 插件元数据（由 bootstrap.js 传入）
  id: string = '';
  version: string = '';
  rootURI: string = '';

  // 子模块状态
  private initialized: boolean = false;
  private menuID: string | null = null;
  private columnDataKey: string | null = null;
  private addedElementIDs: string[] = [];

  // ──────────── 生命周期 ────────────

  /**
   * 插件 startup 时调用。
   * 初始化所有子模块。
   */
  async startup(data: { id: string; version: string; rootURI: string }): Promise<void> {
    if (this.initialized) {
      log('Already initialized, skipping');
      return;
    }

    this.id = data.id;
    this.version = data.version;
    this.rootURI = data.rootURI;

    log(`Starting up v${this.version}`);
    log(`Zotero version: ${Zotero.version}`);

    // 注册偏好面板
    registerPreferencePane(this.id);

    // 注册通知观察者
    this.setupNotifier();

    // 注册自定义菜单
    this.menuID = registerCustomMenu(this.id);

    // 注册自定义列
    this.columnDataKey = await registerCustomColumn(this.id);

    this.initialized = true;
    log('Plugin initialized successfully');
  }

  /**
   * 插件 shutdown 时调用。
   * 清理所有资源，确保插件可安全禁用/卸载。
   */
  shutdown(_data?: any): void {
    if (!this.initialized) return;

    log('Shutting down');

    // 按注册的逆序清理
    unregisterMenu(this.menuID);
    this.menuID = null;

    if (this.columnDataKey) {
      unregisterColumn(this.columnDataKey);
      this.columnDataKey = null;
    }

    notifier.unregisterAll();
    prefs.unobserveAll();

    this.initialized = false;
    log('Shutdown complete');
  }

  /**
   * 插件 install 时调用。
   * 只做一次性初始化，不要在此处修改 UI。
   */
  install(_data: any): void {
    log('Plugin installed');
  }

  /**
   * 插件 uninstall 时调用。
   */
  uninstall(_data: any): void {
    log('Plugin uninstalled');
  }

  // ──────────── 窗口管理 ────────────

  /**
   * 主窗口加载时调用。
   */
  onMainWindowLoad({ window }: { window: Window }): void {
    if (!this.initialized) return;

    log('Main window loaded');

    // 注入 Fluent 本地化
    insertFluent(window);

    // 在此添加窗口特定的 UI
    this.addElementsToWindow(window);
  }

  /**
   * 主窗口卸载时调用。
   */
  onMainWindowUnload({ window }: { window: Window }): void {
    if (!this.initialized) return;

    log('Main window unloaded');

    // 移除 Fluent
    removeFluent(window);

    // 移除窗口特定的 UI
    this.removeElementsFromWindow(window);
  }

  /**
   * 遍历所有已打开的窗口并添加 UI。
   */
  addToAllWindows(): void {
    const windows = Zotero.getMainWindows();
    for (const win of windows) {
      if ((win as any).ZoteroPane) {
        this.onMainWindowLoad({ window: win as unknown as Window });
      }
    }
  }

  /**
   * 遍历所有已打开的窗口并移除 UI。
   */
  removeFromAllWindows(): void {
    const windows = Zotero.getMainWindows();
    for (const win of windows) {
      if ((win as any).ZoteroPane) {
        this.onMainWindowUnload({ window: win as unknown as Window });
      }
    }
  }

  // ──────────── 内部方法 ────────────

  /**
   * 设置通知观察者。
   */
  private setupNotifier(): void {
    notifier.register(
      (event, type, ids, _extraData) => {
        if (!prefs.get(PREFS.ENABLED, true)) return;

        log(`Notifier event: ${event} on ${type} (${ids.length} items)`);

        if (event === 'add' || event === 'modify') {
          this.onItemsChanged(ids);
        }
      },
      ['item', 'collection'],
      'my-plugin-observer'
    );
  }

  /**
   * 条目变更时的回调示例。
   */
  private async onItemsChanged(itemIDs: (string | number)[]): Promise<void> {
    if (!prefs.get(PREFS.DEBUG, false)) return;

    try {
      const numericIDs = itemIDs.map((id) => (typeof id === 'string' ? parseInt(id, 10) : id));
      const items = await Zotero.Items.getAsync(numericIDs);
      for (const item of items) {
        log(`  - Item #${item.id}: "${item.getField('title')}" (${item.itemTypeID})`);
      }
    } catch (e) {
      error(`Error processing items: ${e}`);
    }
  }

  /**
   * 向窗口添加 DOM 元素。
   */
  private addElementsToWindow(_window: Window): void {
    // 示例：此处可添加工具栏按钮、面板等
    // const doc = (window as any).document;
    // const btn = doc.createElement('toolbarbutton');
    // btn.id = `${this.id}-toolbar-button`;
    // ...
  }

  /**
   * 从窗口移除 DOM 元素。
   */
  private removeElementsFromWindow(window: Window): void {
    const doc = window.document;
    for (const id of this.addedElementIDs) {
      doc.getElementById(id)?.remove();
    }
    this.addedElementIDs = [];
  }
}
