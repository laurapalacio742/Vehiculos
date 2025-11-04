import { TipoCombustible } from "./tipoCombustible";

export interface DatosVehiculo {
  marca: string;
  modelo: string;
  anio: number;
  combustible: TipoCombustible;
}
