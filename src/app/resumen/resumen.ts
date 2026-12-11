import { Component, computed, inject, signal } from '@angular/core';
import { RankingService } from '../ranking/ranking.service';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.html',
  styleUrl: './resumen.css',
})
export class Resumen {
  protected readonly ranking = inject(RankingService);
  protected readonly partidas = this.ranking.partidas;
  protected readonly resaltado = this.ranking.resaltado;

  /** Rango seleccionado en el gráfico. 0 significa todos. */
  protected readonly filtroRango = signal(0);

  protected readonly rangos = computed(() =>
    [...new Set(this.partidas().map((p) => p.rango))].sort((a, b) => a - b),
  );

  protected readonly visibles = computed(() => {
    const f = this.filtroRango();
    // Si el rango filtrado ya no existe (por ejemplo, tras borrar el ranking), se muestran todas.
    if (f === 0 || !this.rangos().includes(f)) {
      return this.partidas();
    }
    return this.partidas().filter((p) => p.rango === f);
  });

  protected readonly kpiTotal = computed(() => this.visibles().length);
  protected readonly kpiMejor = computed(() =>
    this.visibles().length ? Math.min(...this.visibles().map((p) => p.intentosUsados)) : null,
  );
  protected readonly kpiMedia = computed(() => {
    const v = this.visibles();
    return v.length ? (v.reduce((s, p) => s + p.intentosUsados, 0) / v.length).toFixed(1) : null;
  });
  protected readonly kpiJugadores = computed(() => new Set(this.visibles().map((p) => p.jugador)).size);

  /** Barras: número de victorias por intentos usados. */
  protected readonly barras = computed(() => {
    const max = Math.max(1, this.visibles().length);
    const cuenta = new Map<number, number>();
    for (const p of this.visibles()) {
      cuenta.set(p.intentosUsados, (cuenta.get(p.intentosUsados) ?? 0) + 1);
    }
    return [...cuenta.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([intentos, n]) => ({ intentos, n, pct: (n / max) * 100 }));
  });

  protected elegirRango(valor: string): void {
    this.filtroRango.set(Number(valor));
  }
}
