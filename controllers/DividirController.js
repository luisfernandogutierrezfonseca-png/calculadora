export default class DividirController {

    dividir(num1, num2) {

        if (num2 == 0) {
            console.log("No se puede dividir entre cero.");
            return;
        }

        console.log(`Resultado: ${num1 / num2}`);
    }

}