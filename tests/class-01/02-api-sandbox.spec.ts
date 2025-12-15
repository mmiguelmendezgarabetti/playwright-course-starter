import { test, expect } from '@playwright/test';

test.describe('Clase 1: Sandbox de API (Sin navegador)', () => {

  test('01 - Mi primer GET Request', async ({ request }) => {
    // Usaremos una API pública de prueba
    const url = 'https://jsonplaceholder.typicode.com/posts/1';

    // TODO: Realiza el GET request (¡No olvides el await!)
    // const response = ...

    // TODO: Valida que el status sea 200
    
    // TODO: Obtén el body (json) de la respuesta
    
    // TODO: Imprime el body en consola (console.log) para verlo
    
    // TODO: Valida que el campo 'id' del body sea 1
  });

});
