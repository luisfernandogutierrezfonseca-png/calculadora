import inquirer from "inquirer";

import SumarController from "./controllers/SumarController.js";
import RestarController from "./controllers/RestarController.js";
import MultiplicarController from "./controllers/MultiplicarController.js";
import DividirController from "./controllers/DividirController.js";

const sumar = new SumarController();
const restar = new RestarController();
const multiplicar = new MultiplicarController();
const dividir = new DividirController();

let opcion;

do {

    const menu = await inquirer.prompt([
        {
            type: "list",
            name: "opcion",
            message: "===== MENÚ =====",
            choices: [
                { name: "1. Sumar", value: 1 },
                { name: "2. Restar", value: 2 },
                { name: "3. Multiplicar", value: 3 },
                { name: "4. Dividir", value: 4 },
                { name: "5. Salir", value: 5 }
            ]
        }
    ]);

    opcion = menu.opcion;

    if (opcion == 5) {
        console.log("Hasta luego.");
        break;
    }

    const datos = await inquirer.prompt([
        {
            type: "number",
            name: "num1",
            message: "Ingrese el primer número:"
        },
        {
            type: "number",
            name: "num2",
            message: "Ingrese el segundo número:"
        }
    ]);

    switch (opcion) {

        case 1:
            sumar.sumar(datos.num1, datos.num2);
            break;

        case 2:
            restar.restar(datos.num1, datos.num2);
            break;

        case 3:
            multiplicar.multiplicar(datos.num1, datos.num2);
            break;

        case 4:
            dividir.dividir(datos.num1, datos.num2);
            break;

    }

} while (opcion != 5);