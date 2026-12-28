const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizarHtml } = require('../security/normalizar-html.cjs');

test('preserva texto, links e entidades ao remover scripts da página', () => {
  const html = normalizarHtml(
    '<SCRIPT>cabecalho()</SCRIPT><main><a href="/serie">Ação &amp; aventura</a>' +
    '<noscript>alternativa</noscript><div><script>rodape()</script></div></main>'
  );
  assert.ok(html.includes('<a href="/serie">Ação &amp; aventura</a>'));
  assert.doesNotMatch(html, /script|alternativa|cabecalho|rodape/i);
});

test('percorre o conteúdo de templates e mantém texto escapado', () => {
  const html = normalizarHtml('<template><script>x()</script><p>&lt;script&gt;</p></template>');
  assert.ok(html.includes('<template><p>&lt;script&gt;</p></template>'));
  assert.equal(normalizarHtml(html), html);
});
