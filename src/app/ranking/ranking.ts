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
}
