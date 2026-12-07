import { defineConfig } from 'vite'

// The build time is stamped in when the site is built (npm run build),
// so it shows when the Docker image was made, not when the page was opened.
export default defineConfig({
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
})
