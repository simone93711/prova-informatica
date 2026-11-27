export class Veicolo {
    constructor(marca, modello){
        if (typeof marca !== "string" || typeof modello !== "string"){
            console.log("Dati non validi!");
        }
        this.marca = marca;
        this.modello = modello;
    }

    descrivi(){
        return `Questo è un veicolo di modello ${this.modello} e di marca ${this.marca}`;
    }
}