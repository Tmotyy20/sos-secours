import type { MetadataRoute } from 'next'

// POC: block every crawler (CLAUDE.md §0).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
  }
}
