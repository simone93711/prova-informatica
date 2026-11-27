// sconti.js
export const applicaSconto = (prezzo, percentuale) => {
  return prezzo - (prezzo * percentuale) / 100;
};

export const formattaEuro = (cifra) => {
  return `${cifra.toFixed(2)} €`;
};
