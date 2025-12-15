import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Ejecutar tests en paralelo */
  fullyParallel: true,
  /* Fallar si olvidamos quitar el .only en CI */
  forbidOnly: !!process.env.CI,
  /* Reintentos */
  retries: process.env.CI ? 2 : 0,
  /* Workers: Para el Sandbox usaremos 1 para ver los logs en orden (opcional) */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter */
  reporter: 'html',

  use: {
    /* Base URL: La definiremos más adelante para el proyecto CRUD */
    // baseURL: 'http://127.0.0.1:3000',

    /* Recolectar trazas en el primer reintento */
    trace: 'on-first-retry',
    headless: true, // Por defecto headless para velocidad
  },

  /* Proyectos para distintos navegadores */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
