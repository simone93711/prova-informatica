import {Auto} from "./auto.mjs";

const avviaTest = () => {
    try{
        const miaAuto = new Auto("Fiat", "500", 3);
        console.log(miaAuto.descrivi());
    }

    catch(error){
        console.log(error);
    }
}

avviaTest();