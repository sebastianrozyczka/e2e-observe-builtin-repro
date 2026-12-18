import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

/** A page that replaces `window.Map` as it loads. */
const app = {
  url: 'http://127.0.0.1:4391',
  command: { executable: 'node', args: ['app/server.mjs'], env: { PORT: '4391' } },
};

export default {
  targets: [
    { name: 'chromium', engine: web(), app },
    { name: 'webkit', engine: web({ browser: 'webkit' }), app },
  ],
  tests: 'tests/*.e2e.ts',
} satisfies E2EConfig;
