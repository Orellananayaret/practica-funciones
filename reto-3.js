// 

function calcularEnvio(distancia, costoPorKm = 500){

    return distancia * costoPorKm

}

// prueba 1: 10 km sin pasar costo

let envio1 = calcularEnvio(10);

console.log(`Envío (costo por defecto): ${envio1}`);

// envio 2: 10 km pasando 800

let envio2 = calcularEnvio(10, 800);
console.log(`Envío (costo 800): ${envio2}`);