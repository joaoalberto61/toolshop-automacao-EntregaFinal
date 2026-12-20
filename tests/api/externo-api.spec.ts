import { test, expect } from '@playwright/test';
import { explicarResposta } from './explicar';
import { Pokemon } from './tipos';

/**
 * Desafio extra (API REST externa): PokeAPI.
 * Valida status code, header e payload do endpoint público /pokemon/pikachu.
 */
test('Externo API - PokeAPI: GET /pokemon/pikachu', async ({ request }) => {
  const resposta = await request.get('https://pokeapi.co/api/v2/pokemon/pikachu');
  const corpo: Pokemon = await resposta.json();
  const tipos = corpo.types.map((t) => t.type.name);

  explicarResposta('Externo API - PokeAPI /pokemon/pikachu', resposta, {
    id: corpo.id,
    name: corpo.name,
    tipos,
    'qtd. de habilidades': corpo.abilities.length,
  });

  // Status Code
  expect(resposta.status()).toBe(200);
  // Header
  expect(resposta.headers()['content-type']).toContain('application/json');
  // Response JSON
  expect(corpo.id).toBe(25);
  expect(corpo.name).toBe('pikachu');
  expect(tipos).toContain('electric');
  expect(corpo.abilities.length).toBeGreaterThan(0);
});
