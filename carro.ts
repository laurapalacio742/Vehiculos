import { Vehiculo } from "./vehiculo";

export class Carro extends Vehiculo {
  encender(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} se encendió.`);
  }

  apagar(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} se apagó.`);
  }
}
