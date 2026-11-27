const carrello1 = [
  { nome: "Cuffie Bluetooth", prezzo: 80, quantita: 1, categoria: "Elettronica" },
  { nome: "Libro di JavaScript", prezzo: 30, quantita: 2, categoria: "Libri" },
  { nome: "Mouse Wireless", prezzo: 40, quantita: 1, categoria: "Elettronica" },
  { nome: "Tazza da caffè", prezzo: 12, quantita: 3, categoria: "Casa" }
];

const calcolaTotaleCarrello = (carrello) => {
    let totale = 0;
    for (let a of carrello){
        totale+=a.prezzo*a.quantita;
    }
    return totale;
}

console.log(calcolaTotaleCarrello(carrello1));