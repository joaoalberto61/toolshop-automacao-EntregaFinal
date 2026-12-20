import { APIResponse } from '@playwright/test';

/**
 * Imprime no console, de forma explicada, o que foi validado na resposta:
 * status code, header Content-Type e um resumo do JSON.
 * Usado nos testes de API para mostrar o resultado durante a apresentação.
 */
export function explicarResposta(
  titulo: string,
  resposta: APIResponse,
  resumoDoJson: Record<string, unknown>,
): void {
  const tipoConteudo = resposta.headers()['content-type'] ?? '(ausente)';

  console.log(`\n===== ${titulo} =====`);
  console.log(`Requisição : GET ${resposta.url()}`);
  console.log(`Status Code: ${resposta.status()} (${resposta.statusText()})`);
  console.log(`Header     : content-type = ${tipoConteudo}`);
  console.log('Response JSON (resumo):');
  for (const [campo, valor] of Object.entries(resumoDoJson)) {
    console.log(`  - ${campo}: ${JSON.stringify(valor)}`);
  }
}
