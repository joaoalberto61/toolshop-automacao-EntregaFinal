/** Tipos das respostas das APIs usadas nos testes. */

// ---- API do Toolshop ----
export interface Produto {
  id: string;
  name: string;
  price: number;
}

export interface RespostaProdutos {
  current_page: number;
  data: Produto[];
  per_page: number;
  total: number;
}

// ---- PokeAPI ----
export interface PokemonTipo {
  type: { name: string };
}

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonTipo[];
  abilities: unknown[];
}
