/**
 * src/notifier.ts — Zotero 通知观察者管理
 *
 * Zotero 内置通知系统，允许插件在数据层发生变化时得到通知。
 *
 * 支持的 events: add | modify | delete | move | remove | refresh | redraw | trash
 * 支持的 types:  item | collection | search | tag | file | sync | group | feed | ...
 *
 * 参考 Zotero 源码：chrome/content/zotero/xpcom/notifier.js
 */

import { log, error } from './utils';

/** 通知事件的回调签名（匹配 zotero-types 的 Notifier.Notify） */
type NotifyCallback = (
  event: string,
  type: string,
  ids: (string | number)[],
  extraData: any
) => void | Promise<void>;

/** 观察者条目 */
interface ObserverEntry {
  id: string;
  types: string[];
}

/**
 * 通知管理器。
 * 封装 Zotero.Notifier.registerObserver/unregisterObserver。
 */
export class NotifierManager {
  private observers: ObserverEntry[] = [];

  /**
   * 注册观察者。
   * @param callback - 通知回调
   * @param types - 监听的类型数组，如 ['item', 'collection']
   * @param label - 调试标签
   * @returns observer ID (string)
   */
  register(
    callback: NotifyCallback,
    types: string[] = ['item'],
    label: string = 'my-plugin-observer'
  ): string {
    const observer = {
      notify: (event: string, type: string, ids: (string | number)[], extraData: any) => {
        try {
          const result = callback(event, type, ids, extraData);
          if (result instanceof Promise) {
            result.catch((e) => error(`Notifier async error: ${e}`));
          }
        } catch (e) {
          error(`Notifier error: ${e}`);
        }
      },
    };

    const id = Zotero.Notifier.registerObserver(
      observer as any,
      types as any,
      label
    );
    this.observers.push({ id, types });
    log(`Notifier registered: ${label} (${types.join(',')})`);
    return id;
  }

  /**
   * 取消注册观察者。
   */
  unregister(id: string): void {
    try {
      Zotero.Notifier.unregisterObserver(id);
      this.observers = this.observers.filter((o) => o.id !== id);
    } catch (e) {
      error(`Failed to unregister observer ${id}: ${e}`);
    }
  }

  /**
   * 取消注册所有观察者（插件关闭时调用）。
   */
  unregisterAll(): void {
    for (const obs of this.observers) {
      try {
        Zotero.Notifier.unregisterObserver(obs.id);
      } catch {
        // ignore
      }
    }
    this.observers = [];
    log('All notifiers unregistered');
  }
}

/** 全局单例 */
export const notifier = new NotifierManager();
