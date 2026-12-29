'use strict';
// O convite vem depois do #, que o navegador não envia ao GitHub.
// Só o formato inteiro passa, e o link do jogo é montado com as partes conferidas.
function ler(texto) {
  const p = /^#([a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?):(\d{1,5})\/([0-9a-f]{64})\/([0-9a-f]{32})$/i.exec(texto);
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
  id('primeira').hidden = !windows || !convite;
  id('rede').hidden = !convite || !convite.local;
  id('recado').textContent =
    quebrado ? 'Este convite está incompleto. Peça o link de novo a quem criou a sala.' :
    !windows ? 'Abra este link no PC com Windows.' :
    convite ? 'Você foi convidado para um duelo.' :
    'Baixe o jogo para criar uma sala ou entrar na de um amigo.';
}

addEventListener('hashchange', mostrar);
mostrar();
