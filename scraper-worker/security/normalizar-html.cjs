const { parse, serialize } = require('parse5');

// Normaliza a página para extração de dados. Não sanitiza HTML para exibição.
function normalizarHtml(html) {
  const documento = parse(html);
  const pendentes = [documento];
  while (pendentes.length) {
    const no = pendentes.pop();
    if (no.content) pendentes.push(no.content);
    if (!no.childNodes) continue;
    no.childNodes = no.childNodes.filter(filho =>
      filho.tagName !== 'script' && filho.tagName !== 'noscript'
    );
    for (const filho of no.childNodes) pendentes.push(filho);
  }
  return serialize(documento);
}

module.exports = { normalizarHtml };
