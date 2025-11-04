import { Vehiculo } from "./vehiculo";

export class Camion extends Vehiculo {
  encender(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} se encendió.`);
  }

  apagar(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} se apagó.`);
  }

  cargar(peso: number): void {
    console.log(`El camión cargó ${peso} kg de mercancía.`);
  }
}
