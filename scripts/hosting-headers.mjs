// Traduz somente a política global e o noindex do Style Guide. Cache permanece a cargo de cada host.
export function renderCloudflareHeaders(vercelConfig) {
  const toBlock = (source, target) => {
    const headers = vercelConfig.headers?.find((rule) => rule.source === source)?.headers;
    if (!Array.isArray(headers) || !headers.length) {
      throw new Error(`Regra de cabeçalhos ausente em vercel.json: ${source}`);
    }
    const names = new Set();
    const lines = headers.map(({ key, value }) => {
      if (!/^[A-Za-z0-9-]+$/.test(key) || typeof value !== 'string' || !value || /[\r\n]/.test(value)) {
        throw new Error(`Cabeçalho inválido na regra ${source}`);
      }
      const normalized = key.toLowerCase();
      if (names.has(normalized)) throw new Error(`Cabeçalho duplicado em ${source}: ${key}`);
      names.add(normalized);
      const line = `  ${key}: ${value}`;
      if (line.length > 2000) throw new Error(`Cabeçalho excede o limite do Cloudflare Pages: ${key}`);
      return line;
    });
    return [target, ...lines].join('\n');
  };

  return [
    '# Gerado pelo build a partir de vercel.json. Nao editar diretamente.',
    toBlock('/(.*)', '/*'),
    toBlock('/style-guide/(.*)', '/style-guide/*'),
    ''
  ].join('\n\n');
}
