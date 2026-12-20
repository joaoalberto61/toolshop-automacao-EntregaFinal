import { Page, Locator } from '@playwright/test';

/**
 * Page Object do módulo 01 - Catálogo & Busca em Tempo Real.
 * Regra: SEM expect aqui dentro. Só ações e leitura de dados.
 * Os seletores usam data-test (confirme com `npm run codegen`).
 */
export class CatalogoPage {
  readonly page: Page;
  readonly campoBusca: Locator;
  readonly botaoBuscar: Locator;
  readonly botaoLimpar: Locator;
  readonly cards: Locator;
  readonly nomesProdutos: Locator;
  readonly precosProdutos: Locator;
  readonly legendaBusca: Locator;
  readonly mensagemSemResultados: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campoBusca = page.getByTestId('search-query');
    this.botaoBuscar = page.getByTestId('search-submit');
    this.botaoLimpar = page.getByTestId('search-reset');
    // Card = link que contém o nome de um produto (seletor semântico, sem CSS).
    this.cards = page.getByRole('link').filter({ has: page.getByTestId('product-name') });
    this.nomesProdutos = page.getByTestId('product-name');
    this.precosProdutos = page.getByTestId('product-price');
    this.legendaBusca = page.getByTestId('search-caption');
    this.mensagemSemResultados = page.getByTestId('no-results');
  }

  async abrir() {
    await this.page.goto('/');
    await this.cards.first().waitFor();
  }

  /**
   * Digita o termo e clica em buscar.
   * Não espera por uma chamada de rede específica: quem valida o resultado
   * são as asserções dos testes, que aguardam a tela atualizar sozinhas.
   */
  async buscar(termo: string) {
    await this.campoBusca.fill(termo);
    await this.botaoBuscar.click();
  }

  /**
   * Simula uma pessoa digitando aos poucos (uma tecla por vez, com pausa curta
   * entre elas), sem clicar em buscar. Serve para exercitar a busca em tempo real
   * e o comportamento de debounce. Sem expect e sem waitForTimeout: o atraso entre
   * as teclas é do próprio pressSequentially.
   */
  async digitarAosPoucos(termo: string, atrasoPorTeclaMs = 120) {
    await this.campoBusca.clear();
    await this.campoBusca.pressSequentially(termo, { delay: atrasoPorTeclaMs });
  }

  async limparBusca() {
    await this.botaoLimpar.click();
  }

  async textosDosNomes(): Promise<string[]> {
    return this.nomesProdutos.allInnerTexts();
  }

  async textosDosPrecos(): Promise<string[]> {
    return this.precosProdutos.allInnerTexts();
  }

  /**
   * Retorna true se há ao menos um produto listado e TODOS os nomes contêm o termo.
   * Só lê dados (sem expect): quem valida é o teste, via expect.poll.
   */
  async todosNomesContem(termo: string): Promise<boolean> {
    const nomes = await this.textosDosNomes();
    return nomes.length > 0 && nomes.every((n) => n.toLowerCase().includes(termo.toLowerCase()));
  }
}
