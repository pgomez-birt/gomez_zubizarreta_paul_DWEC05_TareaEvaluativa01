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

  registrar(partida: Partida): void {
    const lista = [...this.partidas(), partida]
      .sort((a, b) => a.intentosUsados - b.intentosUsados || b.rango - a.rango)
      .slice(0, MAX_ENTRADAS);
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
