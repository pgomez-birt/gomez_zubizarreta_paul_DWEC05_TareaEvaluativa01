import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { Configuracion } from '../models/configuracion';
import { calcularPista, TipoPista } from '../models/pista';
import { RankingService } from '../ranking/ranking.service';

export interface Intento {
  numero: number;
  texto: string;
  tipo: TipoPista;
}

@Component({
  selector: 'app-juego',
  imports: [ReactiveFormsModule],
  templateUrl: './juego.html',
  styleUrl: './juego.css',
})
export class Juego implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly ranking = inject(RankingService);

  /** Configuración recogida en el ejercicio 1. */
  readonly configuracion = input.required<Configuracion>();

  /** Avisa al componente padre de que el jugador quiere empezar otra partida. */
  readonly nuevaPartida = output<void>();

  /** Número secreto que hay que adivinar. Se genera al iniciar la partida. */
  private secreto = 0;

  readonly intentosRestantes = signal(0);
  readonly intentos = signal<Intento[]>([]);
  readonly ganado = signal(false);
  readonly terminado = computed(() => this.ganado() || this.intentosRestantes() === 0);
  readonly mensajeFinal = signal<string | null>(null);

  /** Porcentaje de intentos gastados, para la barra de progreso. */
  readonly progreso = computed(() => {
    const total = this.configuracion().intentos;
    return ((total - this.intentosRestantes()) / total) * 100;
  });

  /** El campo del número valida que esté en el rango [0, rango - 1]. */
  readonly form = this.fb.nonNullable.group({
    numero: ['', [(c: AbstractControl) => this.validarNumero(c)]],
  });

  ngOnInit(): void {
    const c = this.configuracion();
    this.secreto = Math.floor(Math.random() * c.rango);
    this.intentosRestantes.set(c.intentos);
  }

  private validarNumero(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    if (valor === '' || valor === null) {
      return { requerido: true };
    }
    const n = Number(valor);
    if (!Number.isInteger(n)) {
      return { entero: true };
    }
    if (n < 0 || n >= this.configuracion().rango) {
      return { fueraDeRango: true };
    }
    return null;
  }

  /** Mensaje de error del campo de número, o null si es válido. */
  errorNumero(): string | null {
    const control = this.form.controls.numero;
    if (!control.dirty || control.valid) {
      return null;
    }
    const e = control.errors ?? {};
    if (e['entero']) return 'El número debe ser entero';
    if (e['fueraDeRango']) return `Introduce un número entre 0 y ${this.configuracion().rango - 1}`;
    return 'Introduce un número';
  }

  enviar(): void {
    if (this.form.invalid || this.terminado()) {
      return;
    }
    const numero = Number(this.form.getRawValue().numero);
    const { texto, tipo } = calcularPista(numero, this.secreto);

    this.intentos.update((lista) => [...lista, { numero, texto, tipo }]);
    this.intentosRestantes.update((n) => n - 1);

    if (tipo === 'ganado') {
      this.ganado.set(true);
      const c = this.configuracion();
      this.ranking.registrar({
        jugador: `${c.nombre} ${c.apellido}`,
        intentosUsados: c.intentos - this.intentosRestantes(),
        rango: c.rango,
        fecha: new Date().toLocaleDateString('es-ES'),
      });
    } else if (this.intentosRestantes() === 0) {
      this.mensajeFinal.set(`Se acabaron los intentos. El número era ${this.secreto}.`);
    }
    this.form.reset({ numero: '' });
    if (this.terminado()) {
      this.form.disable();
    }
  }

  reiniciar(): void {
    this.nuevaPartida.emit();
  }
}
