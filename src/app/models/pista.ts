/** Categoría de la pista que recibe el jugador tras cada intento. */
export type TipoPista = 'pasaste' | 'caliente' | 'templado' | 'frio' | 'ganado';

export interface Pista {
  texto: string;
  tipo: TipoPista;
}

/**
 * Compara un intento con el número secreto y devuelve la pista.
 * Función pura: no depende de Angular, así que se puede probar de forma aislada.
 */
export function calcularPista(numero: number, secreto: number): Pista {
  if (numero > secreto) {
    return { texto: 'Te pasaste', tipo: 'pasaste' };
  }
  if (numero === secreto) {
    return { texto: 'Has Ganado', tipo: 'ganado' };
  }
  const diferencia = secreto - numero;
  if (diferencia === 1) return { texto: 'Caliente', tipo: 'caliente' };
  if (diferencia === 2) return { texto: 'Templado', tipo: 'templado' };
  return { texto: 'Frío', tipo: 'frio' };
}
