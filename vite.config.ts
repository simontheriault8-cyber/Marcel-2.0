import { defineConfig, type Plugin } from 'vite';
import { execSync } from 'node:child_process';

function resolveBuildId(command: string): string {
  if (command === 'serve') {
    return 'dev-local';
  }
  const envSha = process.env['GITHUB_SHA']?.slice(0, 7);
  if (envSha) {
    return `${envSha}-${Date.now().toString(36)}`;
  }
  try {
    const gitSha = execSync('git rev-parse --short HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    if (gitSha) {
      return `${gitSha}-${Date.now().toString(36)}`;
    }
  } catch {
    // Fallback when .git is unavailable
  }
  return `build-${Date.now().toString(36)}`;
}

function appVersionPlugin(buildId: string): Plugin {
  const payload = JSON.stringify({
    version: buildId,
    builtAt: new Date().toISOString(),
  });

  return {
    name: 'marcel-app-version',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        if (cleanUrl === '/version.json' || cleanUrl.endsWith('/version.json')) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(payload);
          return;
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: payload,
      });
    },
  };
}

export default defineConfig(({ command }) => {
  const buildId = resolveBuildId(command);
  return {
    base: './',
    define: {
      __APP_BUILD_ID__: JSON.stringify(buildId),
    },
    plugins: [appVersionPlugin(buildId)],
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: 'all'
    }
  };
});
