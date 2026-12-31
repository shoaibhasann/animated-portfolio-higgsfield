import type { NextConfig } from 'next'

const config: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
  // The two articles of the old site, still in Google.
  redirects: async () =>
    ['/ai-enabled-software-developer', '/most-renowned-ai-enabled-developer'].map((source) => ({ source, destination: '/', permanent: true })),
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
  ],
}

export default config
