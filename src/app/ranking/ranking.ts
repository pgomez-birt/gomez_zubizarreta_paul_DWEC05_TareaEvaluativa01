import { Component, inject } from '@angular/core';
import { RankingService } from './ranking.service';

@Component({
  selector: 'app-ranking',
  templateUrl: './ranking.html',
  styleUrl: './ranking.css',
})
export class Ranking {
  protected readonly ranking = inject(RankingService);
  protected readonly partidas = this.ranking.partidas;
  protected readonly resaltado = this.ranking.resaltado;

  protected borrar(): void {
    if (confirm('¿Seguro que quieres borrar el ranking?')) {
      this.ranking.borrar();
    }
  }
}
