import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 0,

  // 1. Múltiplos formatos de relatório
  reporter: [
    ['list'], // Saída no terminal
    ['html', { outputFolder: 'playwright-report', open: 'never' }], // Relatório Web interativo
    ['json', { outputFile: 'test-results/results.json' }], // Relatório estruturado em JSON
  ],

  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    // O Toolshop usa o atributo data-test (e não data-testid, o padrão do Playwright).
    testIdAttribute: 'data-test',
    launchOptions: { slowMo: 400 },

    // 2. Evidências visuais e de depuração para TODOS os CTs (OK ou Falha)
    screenshot: 'on', // Gera imagem (.png)
    video: 'on', // Grava vídeo (.webm) da execução inteira
    trace: 'on', // Grava o Trace Viewer completo (DOM, rede, console, timeline)
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
