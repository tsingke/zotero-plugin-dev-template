/**
 * src/prefs.ts — 偏好设置管理器
 *
 * 封装 Zotero.Prefs API，提供类型安全的读写接口。
 *
 * Zotero.Prefs 使用说明：
 * - global=false（默认）：自动添加 "extensions.zotero." 前缀
 * - global=true：使用自定义前缀 "extensions.<plugin>."，推荐插件使用
 */

/** 插件偏好设置键的枚举定义 */
export const PREFS = {
  ENABLED: 'extensions.myplugin.enabled',
  DEBUG: 'extensions.myplugin.debug',
  GREETING: 'extensions.myplugin.greeting',
} as const;

export type PrefKey = (typeof PREFS)[keyof typeof PREFS];

/**
 * 偏好设置管理器类。
 * 提供 get/set/监听 的便捷封装。
 */
export class PrefsManager {
  private observerSymbols: symbol[] = [];

  /**
   * 获取偏好值。
   * @param key - 完整偏好键名
   * @param defaultValue - 默认值（当偏好未设置时返回）
   */
  get(key: string, defaultValue?: any): any {
    try {
      const val = Zotero.Prefs.get(key, true);
      return val !== undefined ? val : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  /**
   * 设置偏好值。
   */
  set(key: string, value: boolean | string | number): void {
    Zotero.Prefs.set(key, value, true);
  }

  /**
   * 监听偏好变化。
   * @returns symbol，用于取消监听
   */
  observe(key: string, callback: (value: any) => void): symbol {
    const sym = Zotero.Prefs.registerObserver(key, callback, true);
    this.observerSymbols.push(sym);
    return sym;
  }

  /**
   * 取消监听。
   */
  unobserve(sym: symbol): void {
    try {
      Zotero.Prefs.unregisterObserver(sym);
    } finally {
      this.observerSymbols = this.observerSymbols.filter((s) => s !== sym);
    }
  }

  /**
   * 取消所有监听（插件关闭时调用）。
   */
  unobserveAll(): void {
    for (const sym of this.observerSymbols) {
      try {
        Zotero.Prefs.unregisterObserver(sym);
      } catch {
        // ignore
      }
    }
    this.observerSymbols = [];
  }
}

/** 全局单例 */
export const prefs = new PrefsManager();
