// Devolve a pessoa à app com a resposta do banco. Não guarda nem envia nada.
const recebido = new URLSearchParams(location.search);
history.replaceState(null, '', location.pathname); // o código não fica no histórico do browser

const enviar = new URLSearchParams();
for (const nome of ['code', 'state', 'error']) {
  const valor = recebido.get(nome);
  if (valor && valor.length <= 2048) enviar.set(nome, valor);
}

if (enviar.has('state') && (enviar.has('code') || enviar.has('error'))) {
  const abrir = document.getElementById('abrir');
  abrir.href = 'saldo://banco?' + enviar;
  abrir.hidden = false;
  document.getElementById('titulo').textContent = enviar.has('code') ? 'Autorização recebida' : 'O banco não autorizou';
  document.getElementById('texto').textContent = 'Se o Saldo não abrir sozinho, toca no botão.';
  location.href = abrir.href;
}
