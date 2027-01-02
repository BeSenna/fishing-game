/* Outro site no mesmo endereço (um blog em usuario.github.io, por exemplo) pode instalar um service worker.
   Ele guarda as páginas do endereço inteiro e passa a entregar sempre a primeira versão que viu deste jogo,
   até mesmo o erro 404 de antes da publicação. Aqui apagamos só as cópias da pasta do jogo. */

async function apagarCopias() {
  const pasta = new URL("./", location.href).href;
  try {
    for (const nome of await caches.keys()) {
      const cache = await caches.open(nome);
      for (const pedido of await cache.keys()) {
        if (pedido.url.startsWith(pasta)) await cache.delete(pedido);
      }
    }
  } catch {
    // sem acesso ao cache, não há o que fazer
  }
}

/* O service worker guarda também o que carrega durante o uso. Por isso, a limpeza se repete na saída. */
export function evitarCopiaAntiga() {
  setTimeout(() => void apagarCopias(), 3000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void apagarCopias();
  });
}
