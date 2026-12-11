import { TestBed } from '@angular/core/testing';
import { Partida, RankingService } from './ranking.service';

const partida = (jugador: string, intentosUsados: number, rango = 6): Partida => ({
  jugador,
  intentosUsados,
  rango,
  fecha: '11/12/2026',
});

describe('RankingService', () => {
  let servicio: RankingService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(RankingService);
  });

  it('ordena por menos intentos y, en empate, por mayor rango', () => {
    servicio.registrar(partida('A', 3));
    servicio.registrar(partida('B', 1));
    servicio.registrar(partida('C', 3, 10));
    expect(servicio.partidas().map((p) => p.jugador)).toEqual(['B', 'C', 'A']);
  });

  it('conserva solo las 10 mejores partidas', () => {
    for (let i = 1; i <= 12; i++) {
      servicio.registrar(partida(`J${i}`, i));
    }
    expect(servicio.partidas().length).toBe(10);
    expect(servicio.partidas().at(-1)?.jugador).toBe('J10');
  });

  it('guarda el ranking en localStorage', () => {
    servicio.registrar(partida('A', 2));
    expect(JSON.parse(localStorage.getItem('ranking-partidas')!)).toHaveLength(1);
  });

  it('alterna el resaltado y lo limpia al borrar', () => {
    servicio.alternarResaltado(2);
    expect(servicio.resaltado()).toBe(2);
    servicio.alternarResaltado(2);
    expect(servicio.resaltado()).toBeNull();
    servicio.registrar(partida('A', 2));
    servicio.alternarResaltado(2);
    servicio.borrar();
    expect(servicio.partidas()).toEqual([]);
    expect(servicio.resaltado()).toBeNull();
  });
});
