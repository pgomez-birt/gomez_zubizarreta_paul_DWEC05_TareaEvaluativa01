import { Component, computed, signal } from '@angular/core';
import { ConfiguracionForm } from './configuracion-form/configuracion-form';
import { Juego } from './juego/juego';
import { Ranking } from './ranking/ranking';
import { Resumen } from './resumen/resumen';
import { Configuracion } from './models/configuracion';

@Component({
  selector: 'app-root',
  imports: [ConfiguracionForm, Juego, Ranking, Resumen],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly configuracion = signal<Configuracion | null>(null);
  protected readonly jugando = computed(() => this.configuracion() !== null);

  protected onRecogida(config: Configuracion): void {
    this.configuracion.set(config);
  }

  /** Vuelve a la configuración: desbloquea el formulario y elimina la partida actual. */
  protected onNuevaPartida(): void {
    this.configuracion.set(null);
  }
}
