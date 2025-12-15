import { test, expect } from '@playwright/test';

test.describe('Clase 1: Fundamentos de JS para Testing', () => {

  test('01 - Operaciones básicas y Aserciones', () => {
    // TODO: Declara dos variables constantes (a y b) con números
    
    // TODO: Realiza una suma y guárdala en una variable 'resultado'

    // TODO: Usa expect() para validar que el resultado es el esperado
    // expect(resultado).toBe(...);
  });

  test('02 - Manipulación de Arrays y Objetos', () => {
    const usuario = {
        nombre: 'QA Student',
        skills: ['Manual', 'Jira']
    };

    // TODO: Agrega 'Playwright' al array de skills del usuario (push)

    // TODO: Valida que el array de skills contenga 'Playwright'
    // Hint: expect(usuario.skills).toContain(...)
  });

});
