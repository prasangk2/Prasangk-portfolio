import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(), 
    mdx()
  ],
  vite: {
    ssr: {
      noExternal: ['gsap', 'reactflow', 'lenis']
    },
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger', 'lenis', 'reactflow']
    },
    build: {
      rollupOptions: {
        external: []
      }
    }
  }
});
