// 简单的测试 Worker
console.log('[Test Worker] Worker started');

// 立即发送一个测试消息
self.postMessage({
  type: 'control',
  name: 'testMessage',
  args: ['Worker is alive!']
});

// 监听消息
self.onmessage = function(e) {
  console.log('[Test Worker] Received message:', e.data);
  self.postMessage({
    type: 'control',
    name: 'echo',
    args: ['Echo: ' + JSON.stringify(e.data)]
  });
};

console.log('[Test Worker] Worker initialized');
