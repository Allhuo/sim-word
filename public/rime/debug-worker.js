// Debug wrapper for worker.js
console.log('[Debug Worker] Starting...');

// 拦截 postMessage 来查看所有消息
const originalPostMessage = self.postMessage;
self.postMessage = function(...args) {
  console.log('[Debug Worker] Sending message:', args[0]);
  return originalPostMessage.apply(this, args);
};

// 检查 SharedArrayBuffer
console.log('[Debug Worker] SharedArrayBuffer available:', typeof SharedArrayBuffer !== 'undefined');
console.log('[Debug Worker] crossOriginIsolated:', self.crossOriginIsolated);

// 监听错误
self.addEventListener('error', (e) => {
  console.error('[Debug Worker] Error event:', e);
  console.error('[Debug Worker] Error details:', {
    message: e.message,
    filename: e.filename,
    lineno: e.lineno,
    colno: e.colno,
    error: e.error
  });
});

self.addEventListener('unhandledrejection', (e) => {
  console.error('[Debug Worker] Unhandled rejection:', e);
  console.error('[Debug Worker] Rejection reason:', e.reason);
});

// 拦截 importScripts 来查看脚本加载
const originalImportScripts = self.importScripts;
self.importScripts = function(...args) {
  console.log('[Debug Worker] importScripts called with:', args);
  try {
    const result = originalImportScripts.apply(this, args);
    console.log('[Debug Worker] importScripts succeeded for:', args);
    return result;
  } catch (error) {
    console.error('[Debug Worker] importScripts failed for:', args, error);
    throw error;
  }
};

// 拦截 fetch (如果 worker 内部使用 fetch)
const originalFetch = self.fetch;
self.fetch = async function(...args) {
  const url = args[0];
  console.log('[Debug Worker] fetch called with:', url);

  // 拦截对 CDN 的 schema 文件请求，重定向到本地
  if (typeof url === 'string' && url.includes('cdn.jsdelivr.net/npm/@rime-contrib/')) {
    // 提取包名和文件名
    // URL 格式: https://cdn.jsdelivr.net/npm/@rime-contrib/{package}@{version}/{filename}
    const match = url.match(/\/@rime-contrib\/([^@]+)@[^/]+\/(.+)$/);
    if (match) {
      const [, packageName, fileName] = match;
      const localUrl = `/rime/schemas/${packageName}/${fileName}`;
      console.log('[Debug Worker] 🔄 Redirecting CDN request to local:', localUrl);

      try {
        const response = await originalFetch.call(this, localUrl, args[1]);
        console.log('[Debug Worker] ✅ Local fetch succeeded:', localUrl, 'status:', response.status);
        return response;
      } catch (error) {
        console.error('[Debug Worker] ❌ Local fetch failed:', localUrl, error);
        console.log('[Debug Worker] Falling back to CDN...');
        // 如果本地获取失败，尝试原始 CDN URL
      }
    }
  }

  try {
    const response = await originalFetch.apply(this, args);
    console.log('[Debug Worker] fetch succeeded:', url, 'status:', response.status);
    return response;
  } catch (error) {
    console.error('[Debug Worker] fetch failed:', url, error);
    throw error;
  }
};

// 在加载 worker-local.js 之前，设置一个拦截器来监听 Module 对象的创建
let moduleSetCount = 0;
Object.defineProperty(self, 'Module', {
  configurable: true,
  get() {
    return this._Module;
  },
  set(value) {
    moduleSetCount++;
    console.log(`[Debug Worker] Module object being set (attempt #${moduleSetCount})`);

    if (value && typeof value === 'object') {
      console.log('[Debug Worker] Module properties:', Object.keys(value));

      // 包装 onRuntimeInitialized
      if (value.onRuntimeInitialized) {
        const originalOnRuntimeInitialized = value.onRuntimeInitialized;
        value.onRuntimeInitialized = async function(...args) {
          console.log('[Debug Worker] 🎉 Module.onRuntimeInitialized called!');
          try {
            const result = await originalOnRuntimeInitialized.apply(this, args);
            console.log('[Debug Worker] onRuntimeInitialized completed successfully');
            return result;
          } catch (error) {
            console.error('[Debug Worker] ❌ onRuntimeInitialized error:', error);
            throw error;
          }
        };
        console.log('[Debug Worker] onRuntimeInitialized wrapped');
      } else {
        console.warn('[Debug Worker] ⚠️  No onRuntimeInitialized in Module');
      }

      // 包装 printErr
      if (value.printErr) {
        const originalPrintErr = value.printErr;
        value.printErr = function(...args) {
          console.log('[Debug Worker] [WASM printErr]', ...args);
          return originalPrintErr.apply(this, args);
        };
      }

      // 包装 print
      if (value.print) {
        const originalPrint = value.print;
        value.print = function(...args) {
          console.log('[Debug Worker] [WASM print]', ...args);
          return originalPrint.apply(this, args);
        };
      }

      // 添加 monitorRuntimeInitialized
      if (value.monitorRuntimeInitialized) {
        const originalMonitor = value.monitorRuntimeInitialized;
        value.monitorRuntimeInitialized = function() {
          console.log('[Debug Worker] monitorRuntimeInitialized called');
          return originalMonitor.apply(this, arguments);
        };
      }
    }

    this._Module = value;
  }
});

// 加载实际的 worker-local.js (使用本地资源)
console.log('[Debug Worker] Loading worker-local.js...');
try {
  importScripts('/rime/worker-local.js');
  console.log('[Debug Worker] worker-local.js loaded successfully');
  console.log('[Debug Worker] Module was set', moduleSetCount, 'times during load');

  // 检查 Module 对象在不同时间点的状态
  setTimeout(() => {
    if (typeof Module !== 'undefined') {
      console.log('[Debug Worker] [1s] Module exists, keys:', Object.keys(Module).slice(0, 20));
      if (Module.calledRun !== undefined) {
        console.log('[Debug Worker] [1s] Module.calledRun:', Module.calledRun);
      }
    } else {
      console.error('[Debug Worker] [1s] Module object not found');
    }
  }, 1000);

  setTimeout(() => {
    if (typeof Module !== 'undefined') {
      console.log('[Debug Worker] [5s] Module exists');
      console.log('[Debug Worker] [5s] Module.calledRun:', Module.calledRun);
      if (Module.FS) {
        console.log('[Debug Worker] [5s] Module.FS exists');
      }
    }
  }, 5000);

  setTimeout(() => {
    console.error('[Debug Worker] [10s] Still waiting for WASM initialization...');
    if (typeof Module !== 'undefined') {
      console.log('[Debug Worker] [10s] Module.calledRun:', Module.calledRun);
      console.log('[Debug Worker] [10s] Module keys sample:', Object.keys(Module).slice(0, 30));
    }
  }, 10000);

} catch (error) {
  console.error('[Debug Worker] Failed to load worker-local.js:', error);
  console.error('[Debug Worker] Error stack:', error.stack);
  self.postMessage({
    type: 'control',
    name: 'deployStatus',
    args: ['failure', 'Failed to load worker-local.js: ' + error.message]
  });
}

console.log('[Debug Worker] Initialized');
