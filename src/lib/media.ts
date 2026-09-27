import type { ImageMetadata } from 'astro';

// Portadas por convención: src/assets/covers/<slug de la release>.jpg
const covers = import.meta.glob<{ default: ImageMetadata }>('../assets/covers/*.jpg', { eager: true });

export function getCover(slug: string): ImageMetadata | undefined {
  return covers[`../assets/covers/${slug}.jpg`]?.default;
}

// https://open.spotify.com/album/ID → https://open.spotify.com/embed/album/ID
export function spotifyEmbed(url?: string): string | undefined {
  const m = url?.match(/open\.spotify\.com\/(album|track|playlist)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : undefined;
}
