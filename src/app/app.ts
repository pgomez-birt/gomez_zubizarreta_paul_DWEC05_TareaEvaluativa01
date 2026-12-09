import { Component, signal } from '@angular/core';
import { ConfiguracionForm } from './configuracion-form/configuracion-form';
import { Configuracion } from './models/configuracion';

@Component({
  selector: 'app-root',
  imports: [ConfiguracionForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly configuracion = signal<Configuracion | null>(null);

  protected onRecogida(config: Configuracion): void {
    this.configuracion.set(config);
  }
}
