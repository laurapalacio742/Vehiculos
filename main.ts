import { TipoCombustible } from "./tipoCombustible";
import { Carro } from "./carro";
import { Camion } from "./camion";
import { Vehiculo } from "./vehiculo";


async function simularViaje(vehiculo: Vehiculo, distancia: number, tiempo: number) {
  console.log("Inicio del viaje...");
  vehiculo.encender();

  await new Promise(resolver => setTimeout(resolver, tiempo));

  vehiculo.conducir(distancia);
  vehiculo.apagar();
  console.log(`El viaje con el ${vehiculo.datos.marca} ${vehiculo.datos.modelo} terminó después de ${distancia} km.\n`);
}

const carro = new Carro({
  marca: "Mazda",
  modelo: "3 Touring",
  anio: 2023,
  combustible: TipoCombustible.Gasolina
});

const camion = new Camion({
  marca: "Chevrolet",
  modelo: "NHR",
  anio: 2020,
  combustible: TipoCombustible.Diesel
});

(async () => {
  await simularViaje(carro, 100, 2000);
  await simularViaje(camion, 150, 3000);
})();
