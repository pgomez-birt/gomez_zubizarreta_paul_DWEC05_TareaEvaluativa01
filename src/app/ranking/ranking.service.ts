import { Injectable, signal } from '@angular/core';

/** Resultado de una partida ganada. */
export interface Partida {
  jugador: string;
  intentosUsados: number;
  rango: number;
  fecha: string;
}

const CLAVE = 'ranking-partidas';
const MAX_ENTRADAS = 10;

/** Guarda las partidas ganadas en localStorage y las ordena por intentos usados. */
@Injectable({ providedIn: 'root' })
export class RankingService {
  readonly partidas = signal<Partida[]>(this.leer());

  /** Número de intentos seleccionado en el gráfico; resalta esas filas en el ranking. */
  readonly resaltado = signal<number | null>(null);

  registrar(partida: Partida): void {
    const lista = [...this.partidas(), partida]
      .sort((a, b) => a.intentosUsados - b.intentosUsados || b.rango - a.rango)
      .slice(0, MAX_ENTRADAS);
    this.guardar(lista);
  }

  /** Selecciona un número de intentos, o lo deselecciona si ya estaba seleccionado. */
  alternarResaltado(intentos: number): void {
    this.resaltado.update((actual) => (actual === intentos ? null : intentos));
  }

  borrar(): void {
    this.resaltado.set(null);
    this.guardar([]);
  }

  private guardar(lista: Partida[]): void {
    this.partidas.set(lista);
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  private leer(): Partida[] {
    try {
      const raw = localStorage.getItem(CLAVE);
      return raw ? (JSON.parse(raw) as Partida[]) : [];
    } catch {
      return [];
    }
  }
}
