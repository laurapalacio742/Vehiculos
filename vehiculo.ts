import { DatosVehiculo } from "./datosVehiculo";

export abstract class Vehiculo {
  datos: DatosVehiculo;
  kilometros: number = 0;

  constructor(datos: DatosVehiculo) {
    this.datos = datos;
  }

  abstract encender(): void;
  abstract apagar(): void;

  conducir(distancia: number): void {
    this.kilometros += distancia;
    console.log(`El vehículo recorrió ${distancia} km.`);
  }

  obtenerInfo(): string {
    return `${this.datos.marca} ${this.datos.modelo} (${this.datos.anio}) - ${this.datos.combustible}`;
  }
}
