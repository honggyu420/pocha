import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const { publicVars } = loadEnv({ prefixes: ['REACT_APP_'] });
const assetPrefix = process.env.PUBLIC_URL || '/';

export default defineConfig({
  plugins: [pluginReact()],
  server: { port: 3000, host: '0.0.0.0' },
  html: { template: './index.html' },
  source: {
    define: { ...publicVars, 'process.env.PUBLIC_URL': JSON.stringify(assetPrefix) },
  },
  output: { assetPrefix, distPath: { root: 'build' } },
});
