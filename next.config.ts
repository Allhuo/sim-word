import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack 配置（Next.js 16 默认）
  turbopack: {
    rules: {
      // 确保 .wasm 文件被正确处理
      '*.wasm': {
        loaders: ['file-loader'],
        as: '*.wasm',
      },
    },
  },

  // 保留 webpack 配置以支持传统构建
  webpack: (config, { isServer }) => {
    // 启用 WebAssembly 支持
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    };

    // 确保 .wasm 文件被正确处理
    config.module.rules.push({
      test: /\.wasm$/,
      type: 'asset/resource',
    });

    return config;
  },

  // 配置 headers 以支持 SharedArrayBuffer (WASM 需要)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
        ],
      },
      {
        // 为 RIME schema 文件添加 CORP 头
        source: '/rime/schemas/:path*',
        headers: [
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
