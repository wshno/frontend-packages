import { defineConfig } from 'vitest/config'

// One Vitest run over every package (each package directory is a project with its own root), so CI
// gets one test report and one coverage report. `npm test` in a package still runs just that package.
export default defineConfig({
  test: {
    projects: ['packages/*'],
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'cobertura', 'json-summary', 'json'],
      // Every source file counts, not only the ones a test imports, so an untested file shows as 0 %.
      include: ['packages/*/src/**/*.ts', 'packages/eslint-config/index.js'],
      exclude: ['**/*.test.*', '**/*.d.ts'],
    },
    reporters: ['default', 'github-actions', 'junit', 'json'],
    outputFile: {
      junit: './coverage/junit-report.xml',
      json: './coverage/json-report.json',
    },
  },
})
