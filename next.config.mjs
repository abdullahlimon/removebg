/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // The @imgly/background-removal library uses WebAssembly + Web Workers.
  // Some browsers require these COOP/COEP headers to enable SharedArrayBuffer,
  // which gives us multi-threaded WASM and ~2-3x faster inference.
  //
  // We use `credentialless` instead of `require-corp` because the model weights
  // are fetched from a third-party CDN — `credentialless` lets cross-origin
  // requests succeed without the CDN needing to opt in via CORP headers.
  // (Falls back gracefully on browsers that don't support it.)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Embedder-Policy', value: 'credentialless' },
        ],
      },
    ];
  },

  // Don't try to bundle these on the server — they're browser-only.
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
      };
    }
    return config;
  },
};

export default nextConfig;
