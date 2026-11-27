const btnOn = document.querySelector("#btn-carica");
const btnFilter = document.querySelector("#btn-economici");
const display = document.querySelector("#totale-prodotti");
const elenco = document.querySelector("#lista-prodotti");

let tutto = [];

const mostra = (array) => {

elenco.innerHTML = "";//ho sentito che innerhtml è pericoloso, perché?
display.textContent = `Elementi mostrati: ${array.length}.`; 

    for (const item of array){
        const elencoli = document.createElement("li");
        elencoli.textContent = `${item.title} - ${item.price}`;
        elenco.appendChild(elencoli); 
    }
}

const scarica = async () => {

if (tutto.length>0){
    mostra(tutto);
    return;
}

    const risposta = await fetch("https://fakestoreapi.com/products");
    tutto = await risposta.json();

    mostra(tutto);

}

btnOn.addEventListener("click", scarica);

btnFilter.addEventListener("click", () => {
const filtrati = tutto.filter(v=>v.price<50);
mostra(filtrati);
});

