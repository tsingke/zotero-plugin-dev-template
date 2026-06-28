/**
 * src/ui.ts — UI 管理
 *
 * 展示如何使用 Zotero 8+ 官方注册 API 添加 UI 元素。
 * 包括：自定义菜单项、自定义列、偏好面板注册、Fluent 本地化加载。
 *
 * 优先使用官方 API（Zotero 8+ 引入），而非手动 DOM 注入。
 * 这些 API 在快速发布周期中更稳定。
 */

import { log, error } from './utils';
import { prefs, PREFS } from './prefs';

/**
 * 注册自定义菜单项（Zotero 8+ API）。
 * @returns 注册的 menuID（用于取消注册），或 null
 */
export function registerCustomMenu(pluginID: string): string | null {
  if (typeof Zotero.MenuManager?.registerMenu === 'function') {
    log('Using Zotero.MenuManager API (Zotero 8+)');
    return Zotero.MenuManager.registerMenu({
      menuID: 'my-plugin-context-menu',
      pluginID,
      target: 'main/library/item',
      menus: [
        {
          menuType: 'menuitem',
          l10nID: 'my-plugin-menu-item-hello',
          onShowing: (_event: any, context: any) => {
            const hasItems = context?.items?.length > 0;
            context.setVisible(hasItems);
          },
          onCommand: async (_event: any, context: any) => {
            const items = context?.items;
            if (items?.length) {
              const title = items[0].getField('title');
              handleHelloAction(title || 'Zotero');
            }
          },
        },
      ],
    }) as unknown as string;
  }

  log('MenuManager API not available');
  return null;
}

/**
 * 取消注册菜单。
 */
export function unregisterMenu(id: string | null): void {
  if (id !== null && typeof Zotero.MenuManager?.unregisterMenu === 'function') {
    Zotero.MenuManager.unregisterMenu(id);
  }
}

/**
 * 注册自定义条目列（Zotero 8+ API）。
 * 此示例创建一个"倒序标题"列。
 */
export async function registerCustomColumn(
  pluginID: string
): Promise<string | null> {
  if (typeof Zotero.ItemTreeManager?.registerColumn !== 'function') {
    log('ItemTreeManager API not available');
    return null;
  }

  try {
    const dataKey = await Zotero.ItemTreeManager.registerColumn({
      dataKey: 'myplugin-reversed-title',
      label: 'Reversed Title',
      pluginID,
      dataProvider: (item: any, _dataKey: string) => {
        const title = item.getField('title') || '';
        return title.split('').reverse().join('');
      },
    });
    log(`Custom column registered: ${dataKey}`);
    return dataKey as unknown as string;
  } catch (e) {
    error(`Failed to register column: ${e}`);
    return null;
  }
}

/**
 * 取消注册自定义列。
 */
export async function unregisterColumn(dataKey: string | null): Promise<void> {
  if (
    dataKey &&
    typeof Zotero.ItemTreeManager?.unregisterColumn === 'function'
  ) {
    await (Zotero.ItemTreeManager.unregisterColumn as any)(dataKey);
  }
}

/**
 * 注册偏好面板。
 */
export function registerPreferencePane(pluginID: string): void {
  if (typeof Zotero.PreferencePanes?.register === 'function') {
    Zotero.PreferencePanes.register({
      pluginID,
      src: 'prefs.xhtml',
      scripts: ['content/plugin.js'],
      stylesheets: [],
    });
    log('Preference pane registered');
  }
}

/**
 * 向窗口注入 Fluent 本地化文件。
 */
export function insertFluent(window: Window): void {
  try {
    (window as any).MozXULElement?.insertFTLIfNeeded('plugin.ftl');
  } catch {
    // 非 XUL 窗口可能不支持
  }
}

/**
 * 移除窗口中的 Fluent 文件引用。
 */
export function removeFluent(window: Window): void {
  const link = window.document.querySelector(
    'link[href="plugin.ftl"]'
  ) as HTMLLinkElement | null;
  link?.remove();
}

/**
 * 处理"打招呼"操作。
 */
export async function handleHelloAction(name: string): Promise<void> {
  const win = Zotero.getMainWindows()[0];
  if (!win) return;

  let message: string;
  try {
    message = (await win.document!.l10n!.formatValue(
      'my-plugin-hello-message',
      { name }
    )) ?? '';
  } catch {
    message = prefs.get(PREFS.GREETING, 'Hello!') + `, ${name}!`;
  }

  (win as any).alert(message);
}
