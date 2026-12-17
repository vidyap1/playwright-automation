# Playwright Automation Framework

- Use TypeScript and `@playwright/test` for browser automation.
- Keep specs in `tests/` and reusable page objects in `pages/`.
- Prefer accessible locators and Playwright web-first assertions.
- Configure the target application with the `BASE_URL` environment variable.
- Run `npm test` for all configured browsers, `npm run test:chromium` for Chromium, and `npm run typecheck` for static checks.
- Install required browsers with `npx playwright install` when setting up a machine.

## Setup Status

- [x] Created this workspace instruction file.
- [x] Scaffolded the TypeScript Playwright framework.
- [x] Added npm scripts, browser projects, page object, and README.
- [x] No VS Code extensions were specified or required.
- [x] No separate VS Code task is needed; npm scripts provide test and typecheck commands.
- [x] Verified test discovery across Chromium, Firefox, and WebKit.
- [x] Documented browser installation and test execution in README.
- [ ] Browser binaries are not installed yet; run `npx playwright install` before executing browser tests.
