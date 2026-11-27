import { readFile, writeFile } from "node:fs/promises";

export const aggiungiContatto = async (nuovoContatto,percorsoFile) => {
  let lista = [];

  try {
    
    const testo = await readFile(percorsoFile, "utf-8");
    const testoFinale = await JSON.parse(testo);
    lista.push(testoFinale);
  
  } catch {
    console.log(lista);
  }

  const mappaId = new Map();

  for (const contatto of lista) {
    mappaId.set(contatto.id, true);
  }

  if (!mappaId.has(contatto.id))lista.push(contatto.id);

  const testoFinale = JSON.stringify(lista, null, 2);
  const testoFinito = await writeFile(percorsoFile);
 

  return lista.length;
};
