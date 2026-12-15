import { existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const distRoot = resolve(projectRoot, 'dist');

const prerenderedRouteFallback: Plugin = {
  name: 'prerendered-route-fallback',
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      if (request.method !== 'GET' && request.method !== 'HEAD') return next();
      const requestUrl = request.url ?? '/';
      const queryIndex = requestUrl.indexOf('?');
      const rawPath = queryIndex === -1 ? requestUrl : requestUrl.slice(0, queryIndex);
      let pathname: string;
      try {
        pathname = decodeURIComponent(rawPath);
      } catch {
        return next();
      }
      if (!pathname.startsWith('/') || pathname.endsWith('/') || /\.[^/]+$/.test(pathname)) return next();

      const routeDocument = resolve(distRoot, `.${pathname}`, 'index.html');
      if (!routeDocument.startsWith(`${distRoot}${sep}`) || !existsSync(routeDocument)) return next();
      request.url = `${pathname}/index.html${queryIndex === -1 ? '' : requestUrl.slice(queryIndex)}`;
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), prerenderedRouteFallback],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
