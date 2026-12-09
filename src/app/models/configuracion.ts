/** Parámetros iniciales de la partida, recogidos en el formulario de configuración. */
export class Configuracion {
  constructor(
    public readonly nombre: string,
    public readonly apellido: string,
    public readonly rango: number,
    public readonly intentos: number,
  ) {}
}
