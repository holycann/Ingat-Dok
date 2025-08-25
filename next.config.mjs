/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance Optimizations
  compress: true, // Enable Gzip compression
  poweredByHeader: false, // Remove X-Powered-By header for security
  reactStrictMode: true, // Enable React Strict Mode

  // Image Optimization
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60, // Cache images for 1 minute
    unoptimized: false, // Enable built-in image optimization
  },

  // Security Headers
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        // Strict Content Security Policy
        {
          key: 'Content-Security-Policy',
          value:
            "default-src 'self'; " +
            "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com; " +
            "style-src 'self' 'unsafe-inline'; " +
            "img-src 'self' data: https:; " +
            "font-src 'self' https://fonts.gstatic.com; " +
            "connect-src 'self' https://sso.kawasan.digital https://www.googletagmanager.com; " +
            "frame-ancestors 'none'; " +
            "base-uri 'self'"
        },
        // Prevent Clickjacking
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        // XSS Protection
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        // Prevent MIME type sniffing
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        // Referrer Policy
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        },
        // Strict Transport Security
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=31536000; includeSubDomains; preload'
        }
      ]
    }
  ],

  // Webpack Configuration
  webpack: (config, { isServer }) => {
    // Minimize bundle size
    config.optimization.minimize = true;

    // Performance budgets
    config.performance = {
      maxAssetSize: 500000, // 500 KB
      maxEntrypointSize: 500000, // 500 KB
      hints: 'warning'
    };

    // Additional security for server-side
    if (isServer) {
      config.externals.push(
        ({ request }, callback) => {
          // Prevent loading of potentially dangerous modules
          const dangerousModules = [
            'child_process',
            'fs',
            'net',
            'tls'
          ];

          if (dangerousModules.includes(request)) {
            return callback(new Error(`Refusing to load dangerous module: ${request}`));
          }

          callback();
        }
      );
    }

    return config;
  },

  // Compiler Options
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production', // Remove console logs in production
    reactRemoveProperties: process.env.NODE_ENV === 'production', // Remove test properties
  },

  // Build Optimization
  productionBrowserSourceMaps: false, // Disable source maps in production
  optimizeFonts: true, // Optimize font loading
  swcMinify: true, // Use SWC for minification

  // Error Handling
  typescript: {
    ignoreBuildErrors: false, // Fail build on TypeScript errors
  },
  eslint: {
    ignoreDuringBuilds: false, // Fail build on ESLint errors
  }
};

export default nextConfig;
