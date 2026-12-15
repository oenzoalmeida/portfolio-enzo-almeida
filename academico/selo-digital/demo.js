"use strict";

const elemento = id => document.getElementById(id);
const proteger = elemento("proteger");
const abrir = elemento("abrir");
const alterar = elemento("alterar");
const estado = elemento("estado");
const cifrado = elemento("cifrado");
const resultado = elemento("resultado");
const registro = {
  id: elemento("identificador").textContent,
  area: elemento("area").textContent,
  status: elemento("registro").textContent
};
let pacote;
const suportado = Boolean(globalThis.crypto?.subtle);
const codificador = new TextEncoder();
const decodificador = new TextDecoder("utf-8", {fatal: true});

function informar(mensagem, tipo = "ok") {
  estado.dataset.kind = tipo;
  estado.textContent = mensagem;
}

async function operar(acao) {
  proteger.disabled = abrir.disabled = alterar.disabled = true;
  try { await acao(); }
  catch {
    informar("Não foi possível concluir esta operação no navegador.", "erro");
    resultado.textContent = "Operação não concluída.";
  } finally {
    proteger.disabled = !suportado;
    abrir.disabled = alterar.disabled = !pacote;
  }
}

proteger.addEventListener("click", () => operar(async () => {
  const chave = await crypto.subtle.generateKey({name: "AES-GCM", length: 256}, false, ["encrypt", "decrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const texto = codificador.encode(JSON.stringify(registro, null, 2));
  const bytes = new Uint8Array(await crypto.subtle.encrypt({name: "AES-GCM", iv}, chave, texto));
  pacote = {chave, iv, bytes};
  cifrado.textContent = btoa(String.fromCharCode(...bytes));
  resultado.textContent = "Registro protegido. Abra o original ou teste a alteração.";
  informar("Registro protegido. A chave só existe nesta aba.");
}));

abrir.addEventListener("click", () => operar(async () => {
  const {chave, iv, bytes} = pacote;
  const texto = await crypto.subtle.decrypt({name: "AES-GCM", iv}, chave, bytes);
  resultado.textContent = decodificador.decode(texto);
  informar("Original aberto. A verificação de integridade passou.");
}));

alterar.addEventListener("click", () => operar(async () => {
  const {chave, iv, bytes} = pacote;
  const copia = bytes.slice();
  copia[0] ^= 1;
  try {
    await crypto.subtle.decrypt({name: "AES-GCM", iv}, chave, copia);
  } catch (erro) {
    if (erro?.name !== "OperationError") throw erro;
    resultado.textContent = "A cópia adulterada foi rejeitada. Nenhum texto foi recuperado.";
    informar("Alteração detectada. O original continua disponível.");
    return;
  }
  resultado.textContent = "A cópia foi aberta inesperadamente. O teste falhou.";
  informar("A alteração não foi detectada.", "erro");
}));

if (suportado) {
  proteger.disabled = false;
  informar("Comece clicando em Proteger.");
} else {
  informar("Web Crypto indisponível. Use um navegador atualizado ou abra o arquivo via localhost.", "erro");
}
