/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const rawTransaction = data;

  const mappedTransaction = {
    ...rawTransaction,
    fechaFormateada: new Date(rawTransaction.timestamp).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }),
  }
  postMessage(mappedTransaction);
});
