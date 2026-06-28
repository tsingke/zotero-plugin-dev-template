/**
 * src/utils.ts — 工具函数
 *
 * 提供插件开发中常用的辅助函数。
 */

/**
 * 安全的日志输出。
 * 仅在 debug 模式下输出，避免生产环境日志泛滥。
 */
export function log(...args: unknown[]): void {
  Zotero.debug('[MyPlugin]', ...(args as any[]));
}

/**
 * 错误日志（始终输出）。
 */
export function error(...args: unknown[]): void {
  Zotero.debug('[MyPlugin][ERROR]', ...(args as any[]));
  const errMsg = args.map((a) => String(a)).join(' ');
  Components.utils.reportError('[MyPlugin] ' + errMsg);
}

/**
 * 获取插件根目录 URI（末尾带 /）。
 * PluginHook 由 bootstrap.js 在全局作用域中定义。
 */
export function getRootURI(): string {
  return (globalThis as any).PluginHook?.rootURI ?? '';
}

/**
 * 等待指定毫秒。
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 获取所有已加载 ZoteroPane 的 Zotero 主窗口。
 */
export function getMainWindows(): Window[] {
  try {
    return Zotero.getMainWindows().filter((w: any) =>
      !!w.ZoteroPane
    ) as unknown as Window[];
  } catch {
    return [];
  }
}
