import { test, expect } from '../../fixtures/auth.fixture';

test.describe('Módulo 01 - Catálogo & Busca em Tempo Real (E2E)', () => {
  test('CT01 - catálogo inicial exibe cards com nome e preço', async ({ catalogoPage }) => {
    await expect(catalogoPage.cards.first()).toBeVisible();
    const totalCards = await catalogoPage.cards.count();
    expect(totalCards).toBeGreaterThan(0);

    // Um nome e um preço por card (evita passar "no vazio" se o seletor não achar nada).
    await expect(catalogoPage.nomesProdutos).toHaveCount(totalCards);
    await expect(catalogoPage.precosProdutos).toHaveCount(totalCards);

    for (const preco of await catalogoPage.textosDosPrecos()) {
      expect(preco).toMatch(/^\$\d+(\.\d{2})?$/);
    }
    for (const nome of await catalogoPage.textosDosNomes()) {
      expect(nome.trim().length).toBeGreaterThan(0);
    }
  });

  test('CT02 - busca por termo retorna apenas produtos relacionados', async ({ catalogoPage }) => {
    await catalogoPage.buscar('Hammer');

    // Espera a listagem atualizar: tem resultado e TODOS os nomes contêm o termo.
    await expect.poll(() => catalogoPage.todosNomesContem('hammer')).toBe(true);
  });

  test('CT03 - busca parcial (substring) encontra produtos', async ({ catalogoPage }) => {
    await catalogoPage.buscar('hamm');

    await expect.poll(() => catalogoPage.todosNomesContem('hamm')).toBe(true);
  });

  test('CT04 - busca sem resultado mostra mensagem de empty state', async ({ catalogoPage }) => {
    await catalogoPage.buscar('xyzabc123');

    await expect(catalogoPage.mensagemSemResultados).toBeVisible();
    await expect(catalogoPage.mensagemSemResultados).toContainText(/no products found/i);
    await expect(catalogoPage.cards).toHaveCount(0);
  });

  test('CT05 - limpar a busca restaura a listagem completa', async ({ catalogoPage }) => {
    const nomesIniciais = await catalogoPage.textosDosNomes();

    await catalogoPage.buscar('Hammer');
    await expect.poll(() => catalogoPage.todosNomesContem('hammer')).toBe(true);

    await catalogoPage.limparBusca();
    await expect(catalogoPage.campoBusca).toHaveValue('');
    // A listagem volta ao que era antes da busca.
    await expect.poll(() => catalogoPage.textosDosNomes()).toEqual(nomesIniciais);
  });

  test('CT09 - digitação gradual (debounce): o resultado final corresponde ao termo completo', async ({ catalogoPage }) => {
    // Digita "hammer" tecla a tecla, como uma pessoa real, sem enviar a busca ainda.
    await catalogoPage.digitarAosPoucos('hammer');
    await expect(catalogoPage.campoBusca).toHaveValue('hammer');

    // Só depois de terminar de digitar a busca é enviada. O auto-wait do expect.poll
    // espera a lista estabilizar: nenhum resultado parcial (ex.: "ham") pode sobrar.
    await catalogoPage.botaoBuscar.click();
    await expect.poll(() => catalogoPage.todosNomesContem('hammer')).toBe(true);
  });

  // ---------------------- Caminho triste ----------------------

  test('CT06 - [triste] termo com script (XSS) é tratado como texto e não executa', async ({ page, catalogoPage }) => {
    let alertaDisparado = false;
    page.on('dialog', async (dialog) => {
      alertaDisparado = true;
      await dialog.dismiss();
    });

    await catalogoPage.buscar('<script>alert(1)</script>');

    await expect(catalogoPage.mensagemSemResultados).toBeVisible();
    await expect(catalogoPage.cards).toHaveCount(0);
    expect(alertaDisparado).toBe(false);
  });

  test("CT07 - [triste] tentativa de SQL Injection não retorna produtos", async ({ catalogoPage }) => {
    await catalogoPage.buscar("' OR '1'='1");

    // Se o termo fosse interpretado como SQL, a listagem completa voltaria.
    await expect(catalogoPage.mensagemSemResultados).toBeVisible();
    await expect(catalogoPage.mensagemSemResultados).toContainText(/no products found/i);
    await expect(catalogoPage.cards).toHaveCount(0);
  });

  test('CT08 - [triste] termo com erro de digitação não retorna produtos e a busca pode ser limpa', async ({ catalogoPage }) => {
    // "Hamer" (um "m" a menos): a busca é por substring, não aproximada.
    await catalogoPage.buscar('Hamer');

    await expect(catalogoPage.mensagemSemResultados).toBeVisible();
    await expect(catalogoPage.mensagemSemResultados).toContainText(/no products found/i);
    await expect(catalogoPage.cards).toHaveCount(0);

    // Recuperação: depois do empty state, limpar volta à listagem normal.
    await catalogoPage.limparBusca();
    await expect(catalogoPage.campoBusca).toHaveValue('');
    await expect(catalogoPage.cards.first()).toBeVisible();
  });
});
