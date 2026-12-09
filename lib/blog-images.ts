// Every post has a cover at public/blog-images/<slug>/cover.jpg (1200x630).
// Covers and infographics are rendered from HTML templates by scripts/blog-images (see README there).
export const COVER_WIDTH = 1200
export const COVER_HEIGHT = 630

export function coverImage(slug: string) {
  return `/blog-images/${slug}/cover.jpg`
}
