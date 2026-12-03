// Avalia relatorios do Lighthouse.
//   node scripts/lighthouse-report.mjs ok <arquivo.json>   -> codigo 0 quando a auditoria rodou sem erro de execucao
//   node scripts/lighthouse-report.mjs notas <pasta> [minima] -> imprime notas e bytes; codigo 1 se alguma nota for abaixo da minima
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , mode, target, minima = '90'] = process.argv;

const load = (file) => JSON.parse(readFileSync(file, 'utf8'));

if (mode === 'ok') {
  const report = load(target);
  process.exit(report.runtimeError ? 1 : 0);
}

if (mode === 'notas') {
  const limite = Number(minima);
  let abaixo = false;
  for (const name of readdirSync(target).filter((f) => f.endsWith('.json'))) {
    const report = load(join(target, name));
    if (report.runtimeError) throw Error(name + ': ' + report.runtimeError.message);
    const scores = Object.fromEntries(
      Object.entries(report.categories).map(([k, v]) => [k, Math.round(v.score * 100)])
    );
    const totalKB = Math.round(report.audits['total-byte-weight'].numericValue / 1024);
    console.log(name, JSON.stringify(scores), 'totalKB=' + totalKB);
    for (const [categoria, nota] of Object.entries(scores)) {
      if (nota < limite) {
        console.log('ABAIXO DA NOTA MINIMA: ' + name + ' ' + categoria + '=' + nota);
        abaixo = true;
      }
    }
  }
  process.exit(abaixo ? 1 : 0);
}

throw Error('Modo invalido: ' + mode);
