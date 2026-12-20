import { test, expect } from '@playwright/test';
import { explicarResposta } from './explicar';
import { Produto, RespostaProdutos } from './tipos';

const API = 'https://api.practicesoftwaretesting.com';

test.describe('Módulo 01 - Catálogo & Busca (API)', () => {
  test('API01 - GET /products?q=hammer retorna 200 e apenas produtos que casam com o termo', async ({ request }) => {
    const resposta = await request.get(`${API}/products`, { params: { q: 'hammer' } });
    const corpo: RespostaProdutos = await resposta.json();

    explicarResposta('API01 - busca por "hammer"', resposta, {
      'total de produtos': corpo.total,
      'nomes retornados': corpo.data.map((p: Produto) => p.name),
    });

    // Status Code
    expect(resposta.status()).toBe(200);
    // Header
    expect(resposta.headers()['content-type']).toContain('application/json');
    // Response JSON
    expect(Array.isArray(corpo.data)).toBe(true);
    expect(corpo.data.length).toBeGreaterThan(0);
    for (const produto of corpo.data) {
      expect(produto.name.toLowerCase()).toContain('hammer');
    }
  });

  test('API02 - busca parcial (q=hamm) valida correspondência por substring', async ({ request }) => {
    const resposta = await request.get(`${API}/products`, { params: { q: 'hamm' } });
    const corpo: RespostaProdutos = await resposta.json();

    explicarResposta('API02 - busca parcial "hamm"', resposta, {
      'total de produtos': corpo.total,
      'nomes retornados': corpo.data.map((p: Produto) => p.name),
    });

    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toContain('application/json');
    expect(corpo.data.length).toBeGreaterThan(0);
    for (const produto of corpo.data) {
      expect(produto.name.toLowerCase()).toContain('hamm');
    }
  });

  test('API03 - termo inexistente retorna 200 com lista vazia (empty state)', async ({ request }) => {
    const resposta = await request.get(`${API}/products`, { params: { q: 'xyzabc123' } });
    const corpo: RespostaProdutos = await resposta.json();

    explicarResposta('API03 - termo inexistente', resposta, {
      'total de produtos': corpo.total,
      'itens em data': corpo.data.length,
    });

    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toContain('application/json');
    expect(corpo.data).toHaveLength(0);
    expect(corpo.total).toBe(0);
  });

  test('API04 - cada produto possui os campos esperados com os tipos corretos', async ({ request }) => {
    const resposta = await request.get(`${API}/products`, { params: { q: 'hammer' } });
    const corpo: RespostaProdutos = await resposta.json();

    explicarResposta('API04 - campos do produto', resposta, {
      'primeiro produto': corpo.data[0],
    });

    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toContain('application/json');
    expect(corpo.data.length).toBeGreaterThan(0);
    for (const produto of corpo.data) {
      expect(produto).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          price: expect.any(Number),
        }),
      );
      expect(produto.price).toBeGreaterThan(0);
    }
  });

  test('API05 - busca não diferencia maiúsculas de minúsculas', async ({ request }) => {
    const respMinuscula = await request.get(`${API}/products`, { params: { q: 'hammer' } });
    const respMaiuscula = await request.get(`${API}/products`, { params: { q: 'HAMMER' } });
    const minuscula: RespostaProdutos = await respMinuscula.json();
    const maiuscula: RespostaProdutos = await respMaiuscula.json();

    explicarResposta('API05 - q=HAMMER (maiúscula)', respMaiuscula, {
      'total com "hammer"': minuscula.total,
      'total com "HAMMER"': maiuscula.total,
    });

    expect(respMinuscula.status()).toBe(200);
    expect(respMaiuscula.status()).toBe(200);
    expect(respMaiuscula.headers()['content-type']).toContain('application/json');
    expect(maiuscula.total).toBe(minuscula.total);
  });

  test('API06 - resposta traz metadados de paginação consistentes', async ({ request }) => {
    const resposta = await request.get(`${API}/products`, { params: { page: 1 } });
    const corpo: RespostaProdutos = await resposta.json();

    explicarResposta('API06 - paginação', resposta, {
      current_page: corpo.current_page,
      per_page: corpo.per_page,
      total: corpo.total,
      'itens nesta página': corpo.data.length,
    });

    expect(resposta.status()).toBe(200);
    expect(resposta.headers()['content-type']).toContain('application/json');
    expect(corpo.current_page).toBe(1);
    expect(corpo.total).toBeGreaterThanOrEqual(corpo.data.length);
    expect(corpo.data.length).toBeLessThanOrEqual(corpo.per_page);
  });
});
