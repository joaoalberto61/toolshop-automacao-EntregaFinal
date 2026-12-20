# Automação de Testes - Toolshop (Módulo 01: Catálogo & Busca em Tempo Real)

Suíte de testes automatizados com **Playwright + TypeScript**, usando Page Object e fixtures.

- Sistema testado: https://practicesoftwaretesting.com (UI) e https://api.practicesoftwaretesting.com (API)
- Módulo: 01 - Catálogo & Busca em Tempo Real
- Desafio extra: SauceDemo (E2E externo) e PokeAPI (API externa)

## Estrutura

```
pages/CatalogoPage.ts           Page Object (sem expect)
fixtures/auth.fixture.ts        Fixture que abre o catálogo (público, sem login)
tsconfig.json                   TypeScript em modo strict
presentation/                   Slides usados na apresentação
evidencias-extras/              GIFs e prints extras usados neste README
.gitignore                      Ignora node_modules, playwright-report e test-results
tests/e2e/toolshop-modulo-01.spec.ts   9 testes E2E do módulo (6 felizes, incluindo digitação gradual/debounce, + 3 tristes)
tests/e2e/externo-e2e.spec.ts        1 teste E2E externo (SauceDemo)
tests/api/toolshop-api-01.spec.ts      6 testes de API do módulo
tests/api/externo-api.spec.ts        1 teste de API externa (PokeAPI)
tests/api/tipos.ts                   Interfaces TypeScript das respostas
tests/api/explicar.ts                Imprime status, header e JSON explicados no console
```

## Como executar

```bash
npm install
npx playwright install chromium

npm test              # tudo
npm run test:e2e      # só UI
npm run test:api      # só API
npm run test:headed   # com navegador visível, 1 janela por vez
npm run test:demo     # para a apresentação: 1 worker, uma janela por vez
npm run report        # abre o relatório HTML
```

## Casos de teste

| ID | Tipo | Descrição |
|----|------|-----------|
| CT01 | E2E | Catálogo inicial exibe cards com nome e preço |
| CT02 | E2E | Busca por termo retorna só produtos relacionados |
| CT03 | E2E | Busca parcial encontra produtos |
| CT04 | E2E | Busca sem resultado mostra mensagem (empty state) |
| CT05 | E2E | Limpar busca restaura a listagem |
| CT06 | E2E (triste) | Termo com `<script>` não executa e mostra empty state |
| CT07 | E2E (triste) | Tentativa de SQL Injection não retorna produtos |
| CT08 | E2E (triste) | Erro de digitação ("Hamer") mostra empty state e a busca pode ser limpa |
| CT09 | E2E | Digitação gradual (debounce): o resultado final corresponde ao termo completo |
| API01-06 | API | Busca, busca parcial, vazio, schema, case-insensitive, paginação |
| Externo E2E | E2E | SauceDemo: ordenar por preço |
| Externo API | API | PokeAPI: GET /pokemon/pikachu |

## Evidências da execução completa

A configuração (`playwright.config.ts`) captura **screenshot, vídeo e trace para todos os testes** (OK ou falha) e gera relatórios em três formatos: terminal (`list`), HTML (`playwright-report/`) e JSON (`test-results/results.json`).

Para gerar o pacote limpo de evidências:

```bash
# Linux/macOS
rm -rf playwright-report test-results
# Windows (PowerShell)
# Remove-Item -Recurse -Force playwright-report, test-results

npx playwright test
```

Estrutura do `.zip` entregue (`Equipe_ModuloX_Relatorios.zip`):

```
playwright-report/     Relatório HTML completo (index.html + assets)
test-results/          Uma pasta por CT com video.webm, test-finished-1.png, trace.zip + results.json
evidencias-extras/     (Opcional) GIFs e prints usados neste README
```

As pastas `playwright-report/` e `test-results/` estão no `.gitignore` e não vão para o repositório.

### Prints da execução

<!-- Adicione aqui os prints do terminal e do relatório HTML (salve em evidencias-extras/) -->

![Terminal](evidencias-extras/terminal.png)
![Relatório HTML](evidencias-extras/relatorio-html.png)
