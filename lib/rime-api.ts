/**
 * RIME 输入法引擎 API 封装
 * 直接使用原生 Worker API，匹配 My RIME 的通信协议
 */

import type { RimeProcessResult } from './rime-types';

// RIME Worker 封装类
class RimeAPI {
  private worker: Worker | null = null;
  private isInitialized = false;
  private initPromise: Promise<void> | null = null;
  private requestId = 0;
  private pendingRequests: Map<number, { resolve: Function; reject: Function }> = new Map();

  /**
   * 初始化 RIME Worker
   */
  async init(): Promise<void> {
    // 如果已经在初始化，等待初始化完成
    if (this.initPromise) {
      return this.initPromise;
    }

    // 如果已经初始化完成，直接返回
    if (this.isInitialized) {
      return;
    }

    // 创建初始化 Promise
    this.initPromise = (async () => {
      try {
        console.log('[RIME API] ========== Starting RIME Initialization ==========');

        // 检查 SharedArrayBuffer 是否可用
        console.log('[RIME API] Cross-Origin Isolated:', self.crossOriginIsolated);
        console.log('[RIME API] SharedArrayBuffer available:', typeof SharedArrayBuffer !== 'undefined');

        if (!self.crossOriginIsolated) {
          console.warn('[RIME API] ⚠️  WARNING: crossOriginIsolated is false!');
          console.warn('[RIME API] SharedArrayBuffer may not work correctly');
          console.warn('[RIME API] Check COOP/COEP headers in Network tab');
        }

        console.log('[RIME API] Creating Worker from /rime/debug-worker.js');

        // 创建 Worker（使用 debug wrapper）
        this.worker = new Worker('/rime/debug-worker.js');

        // 等待 Worker WASM 初始化完成
        console.log('[RIME API] Waiting for Worker WASM initialization...');
        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            console.error('[RIME API] ❌ Worker WASM initialization timeout after 30s');
            reject(new Error('Worker WASM initialization timeout'));
          }, 30000);

          let wasmReady = false;

          const messageHandler = (event: MessageEvent) => {
            console.log('[RIME API] Worker message during init:', event.data);

            const { type, name, args } = event.data;

            // 等待 WASM onRuntimeInitialized 完成的信号
            // debug-worker.js 会在 onRuntimeInitialized 完成后继续执行
            // 我们可以通过检测 Module 对象的存在来判断
            // 但更简单的方法是等待一个短暂延迟后发送 deploy
            if (type === 'control') {
              console.log('[RIME API] Control message:', name, args);
            }
          };

          this.worker?.addEventListener('message', messageHandler);

          // WASM 加载通常很快，等待 2 秒后认为初始化完成
          setTimeout(() => {
            console.log('[RIME API] ✅ Assuming WASM initialized, ready to deploy');
            clearTimeout(timeout);
            this.worker?.removeEventListener('message', messageHandler);
            resolve();
          }, 2000);
        });

        // 按照 My RIME 原始设计：直接调用 setIME
        // setIME 内部会自动：
        // 1. 调用 sa() 下载 schema 文件（如果不存在）
        // 2. 调用 Module.ccall("set_ime") 设置输入法
        // 不需要手动 deploy
        console.log('[RIME API] Setting IME to luna_pinyin (will auto-download schema if needed)...');
        await this.callWorkerFunction('setIME', 'luna_pinyin');
        console.log('[RIME API] ✅ IME set successfully');

        // 设置每页显示 5 个候选词
        console.log('[RIME API] Setting page size to 5 candidates...');
        await this.callWorkerFunction('setPageSize', 5);
        console.log('[RIME API] ✅ Page size set to 5');

        this.isInitialized = true;
        console.log('[RIME API] ========== RIME Initialized Successfully ==========');
      } catch (error) {
        this.initPromise = null;
        console.error('[RIME API] ========== Initialization Failed ==========');
        console.error('[RIME API] Error:', error);
        throw error;
      }
    })();

    return this.initPromise;
  }

  /**
   * 调用 Worker 函数
   */
  private callWorkerFunction(name: string, ...args: any[]): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.worker) {
        reject(new Error('Worker not initialized'));
        return;
      }

      const id = this.requestId++;
      this.pendingRequests.set(id, { resolve, reject });

      // 发送消息给 Worker（使用 LambdaWorker 的格式）
      this.worker.postMessage({
        name,
        args,
        transferableIndices: []
      });

      // 临时监听响应
      const messageHandler = (event: MessageEvent) => {
        const { type, result, error } = event.data;

        if (type === 'success') {
          this.worker?.removeEventListener('message', messageHandler);
          resolve(result);
        } else if (type === 'error') {
          this.worker?.removeEventListener('message', messageHandler);
          reject(new Error(error?.message || 'Worker function call failed'));
        }
      };

      this.worker.addEventListener('message', messageHandler);

      // 超时处理
      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id);
          this.worker?.removeEventListener('message', messageHandler);
          reject(new Error(`Worker function call timeout: ${name}`));
        }
      }, 30000); // 30秒超时
    });
  }

  /**
   * 设置输入法方案
   */
  async setIME(schemaId: string): Promise<void> {
    await this.callWorkerFunction('setIME', schemaId);
  }

  /**
   * 处理按键输入
   * @param key 按键字符或特殊键名（如 'Backspace', 'Escape', 'Delete'等）
   */
  async processKey(key: string): Promise<RimeProcessResult> {
    // 将特殊键名转换为 RIME 的花括号格式
    let processedKey = key;

    // 特殊键映射表
    const specialKeys: Record<string, string> = {
      'Backspace': '{BackSpace}',
      'BackSpace': '{BackSpace}',
      'Delete': '{Delete}',
      'Escape': '{Escape}',
      'Enter': '{Return}',
      'Return': '{Return}',
      'Tab': '{Tab}',
      'Space': '{space}',
      ' ': ' ',  // 空格字符直接保持
      'ArrowLeft': '{Left}',
      'ArrowRight': '{Right}',
      'ArrowUp': '{Up}',
      'ArrowDown': '{Down}',
      'Home': '{Home}',
      'End': '{End}',
      'PageUp': '{Page_Up}',
      'PageDown': '{Page_Down}',
    };

    if (specialKeys[key]) {
      processedKey = specialKeys[key];
    }

    const result = await this.callWorkerFunction('process', processedKey);
    return result as RimeProcessResult;
  }

  /**
   * 选择候选词
   */
  async selectCandidate(index: number): Promise<string> {
    const result = await this.callWorkerFunction('selectCandidateOnCurrentPage', index);
    return result as string;
  }

  /**
   * 翻页
   */
  async changePage(isNext: boolean): Promise<string> {
    const result = await this.callWorkerFunction('changePage', isNext);
    return result as string;
  }

  /**
   * 设置页面大小
   */
  async setPageSize(size: number): Promise<void> {
    await this.callWorkerFunction('setPageSize', size);
  }

  /**
   * 清空当前输入
   */
  async clearComposition(): Promise<void> {
    // Escape 会被 processKey 自动转换为 {Escape}
    await this.processKey('Escape');
  }

  /**
   * 销毁 Worker
   */
  destroy(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isInitialized = false;
      this.initPromise = null;
      this.pendingRequests.clear();
    }
  }
}

// 导出单例
export const rimeAPI = new RimeAPI();
