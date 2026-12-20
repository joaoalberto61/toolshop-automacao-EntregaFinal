import { test, expect } from '@playwright/test';

/**
 * Desafio extra (UI externa): SauceDemo.
 * Fluxo: login -> ordenar produtos por preço (menor para maior) -> validar ordenação.
 * O SauceDemo usa o atributo data-test, o mesmo configurado em testIdAttribute.
 */
test('Externo E2E - SauceDemo: ordenar produtos por preço crescente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);

  await page.getByTestId('product-sort-container').selectOption('lohi');

  const lerPrecos = async (): Promise<number[]> => {
    const textos = await page.getByTestId('inventory-item-price').allInnerTexts();
    return textos.map((t) => Number(t.replace('$', '')));
  };

  // Aguarda a lista reordenar: a ordem inicial (A-Z) não é crescente por preço.
  await expect
    .poll(async () => {
      const precos = await lerPrecos();
      return precos.length === 6 && precos.every((p, i) => i === 0 || precos[i - 1] <= p);
    }, { message: 'preços devem estar em ordem crescente' })
    .toBe(true);
});
