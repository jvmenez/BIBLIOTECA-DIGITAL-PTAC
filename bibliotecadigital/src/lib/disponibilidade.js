export function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(book.available);
    }, 800);
  });
}