'use strict';
// O convite vem depois do #, que o navegador não envia ao GitHub.
// O link do jogo é montado só com as partes conferidas. O que o mensageiro juntar no fim é ignorado.
function ler(texto) {
  try { texto = decodeURIComponent(texto); } catch { /* fica como veio */ }
  const p = /^#([a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?):(\d{1,5})\/([0-9a-f]{64})\/([0-9a-f]{32})(?![0-9a-f])/i.exec(texto);
  if (!p || p[1].includes('..') || +p[2] < 1 || +p[2] > 65535) return null;
  return {
    link: `duelocurvo://${p[1]}:${+p[2]}/${p[3]}/${p[4]}`,
    local: /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)\d+(\.\d+)*$/.test(p[1])
  };
}

function mostrar() {
  const id = nome => document.getElementById(nome);
  const convite = ler(location.hash);
  const quebrado = !convite && location.hash.length > 1;
  const windows = /Windows NT/.test(navigator.userAgent);

  id('acoes').hidden = !windows;
  id('jogar').hidden = !convite;
  if (convite) id('jogar').setAttribute('href', convite.link);
  else id('jogar').removeAttribute('href');
  id('tenho').hidden = !windows;
  id('primeira').hidden = !windows || !convite;
  id('rede').hidden = !convite || !convite.local;
  id('recado').textContent =
    quebrado ? 'Este convite está incompleto. Peça o link de novo a quem criou a sala.' :
    !windows ? 'Abra este link no PC com Windows.' :
    convite ? 'Você foi convidado para um duelo.' :
    'Recebeu um convite? Este link veio sem ele. Volte à mensagem e abra o link comprido, que tem # no meio.';
}

addEventListener('hashchange', mostrar);
mostrar();
