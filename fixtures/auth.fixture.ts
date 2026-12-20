import { test as base, expect } from '@playwright/test';
import { CatalogoPage } from '../pages/CatalogoPage';

type Fixtures = {
  catalogoPage: CatalogoPage;
};

/**
 * O catálogo é público, então não precisa de login para o módulo 01.
 * (O módulo de Login não é foco da apresentação.)
 * Se precisar de sessão no futuro, adicione aqui um setup de storageState.
 */
export const test = base.extend<Fixtures>({
  catalogoPage: async ({ page }, use) => {
    const catalogo = new CatalogoPage(page);
    await catalogo.abrir();
    await use(catalogo);
  },
});

export { expect };
