# e2e observe on a page that replaced a built-in

This repo reproduces a bug in [e2e](https://github.com/e2e-inc/e2e). The page replaces a JavaScript built-in the engine needs (`window.Map = 1`). A locator then fails with `EVALUATE_FAILED`, a test failure. `screen.tree()`, which observes the page, fails with `ENGINE_FAILURE`, an infrastructure failure, so the run exits 3 instead of 1. An `agent.act` step on the same page fails the same way, as `APP_UNREACHABLE`.

```bash
npm install
npx playwright install webkit   # only for the webkit target
npm test
```

`app/server.mjs` serves a page with a button and `<script>window.Map = 1;</script>`. `tests/clobbered.e2e.ts` runs a locator assertion and `screen.tree()` on it, on two targets:

| Target | Test | Result |
| --- | --- | --- |
| `chromium` (direct CDP) | locator | `EVALUATE_FAILED: locate failed: the page deleted or replaced a JavaScript built-in ...` |
| `chromium` (direct CDP) | `screen.tree()` | `ENGINE_FAILURE: observe failed: TypeError: Map is not a constructor` |
| `webkit` (Playwright) | locator | `ENGINE_FAILURE: locate failed: locator.evaluateAll: TypeError: 1 is not a constructor ...` |
| `webkit` (Playwright) | `screen.tree()` | `ENGINE_FAILURE: observe failed: jsHandle.evaluateHandle: TypeError: 1 is not a constructor ...` |

Expected: on `chromium`, `screen.tree()` fails with `EVALUATE_FAILED`, as the locator does. `npx e2e run --target chromium` then exits 1, not 3.

Checked with e2e 0.27.0-nightly-20261219031729 and @e2e-dev/web 0.18.0-nightly-20261219031729 from npm, on Node 26. The direct-CDP Chromium engine is not in a stable release yet, so this repo pins the nightly.
