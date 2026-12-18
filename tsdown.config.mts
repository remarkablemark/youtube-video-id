import { defineConfig, type UserConfig } from 'tsdown';

const config = {
  globalName: 'YouTubeVideoId',
  sourcemap: true,
} satisfies UserConfig;

export default defineConfig([
  {
    ...config,
    format: ['esm', 'cjs'],
  },

  {
    ...config,
    format: 'umd',
    outputOptions: {
      entryFileNames: 'youtube-video-id.js',
    },
  },

  {
    ...config,
    format: 'umd',
    minify: true,
    outputOptions: {
      entryFileNames: 'youtube-video-id.min.js',
    },
  },
]);
