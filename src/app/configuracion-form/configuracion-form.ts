import { Component, effect, inject, input, output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Configuracion } from '../models/configuracion';

/** Rango mínimo permitido para el número aleatorio. */
const RANGO_MINIMO = 4;
/** Número mínimo de intentos permitido. */
const INTENTOS_MINIMOS = 1;

/** Rechaza cadenas vacías o compuestas solo por espacios. */
function noVacio(control: AbstractControl): ValidationErrors | null {
  return typeof control.value === 'string' && control.value.trim() === '' ? { vacio: true } : null;
}

@Component({
  selector: 'app-configuracion-form',
  imports: [ReactiveFormsModule],
  templateUrl: './configuracion-form.html',
  styleUrl: './configuracion-form.css',
})
export class ConfiguracionForm {
  private readonly fb = inject(FormBuilder);

  /** Emite la configuración cuando el usuario pulsa "Recoger Datos". */
  readonly recogida = output<Configuracion>();

  /** Cuando es true, todos los campos quedan bloqueados (la partida ya ha empezado). */
  readonly bloqueado = input(false);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, noVacio]],
    apellido: ['', [Validators.required, noVacio]],
    rango: [null as number | null, [Validators.required, Validators.min(RANGO_MINIMO), Validators.pattern(/^\d+$/)]],
    intentos: [null as number | null, [Validators.required, Validators.min(INTENTOS_MINIMOS), Validators.pattern(/^\d+$/)]],
  });

  readonly rangoMinimo = RANGO_MINIMO;

  constructor() {
    effect(() => {
      if (this.bloqueado()) {
        this.form.disable();
      } else {
        this.form.enable();
      }
    });
  }

  /** Mensaje de feedback para un campo, o null si el campo es correcto o aún no se ha tocado. */
  mensaje(campo: 'nombre' | 'apellido' | 'rango' | 'intentos'): string | null {
    const control = this.form.get(campo);
    if (!control || control.disabled || !control.dirty || control.valid) {
      return null;
    }
    const e = control.errors ?? {};
    switch (campo) {
      case 'nombre':
        return 'El nombre no puede estar vacío';
      case 'apellido':
        return 'El apellido no puede estar vacío';
      case 'rango':
        if (e['required']) return 'Introduce un rango';
        if (e['pattern']) return 'El rango debe ser un número entero';
        return `El rango mínimo es ${RANGO_MINIMO}`;
      case 'intentos':
        if (e['required']) return 'Introduce el número de intentos';
        if (e['pattern']) return 'Los intentos deben ser un número entero';
        return `Debes tener al menos ${INTENTOS_MINIMOS} intento`;
    }
  }

  /** Muestra el tick verde cuando un campo ha sido editado y es válido. */
  correcto(campo: 'nombre' | 'apellido' | 'rango' | 'intentos'): boolean {
    const control = this.form.get(campo);
    return !!control && control.enabled && control.dirty && control.valid;
  }

  recoger(): void {
    if (this.form.invalid || this.bloqueado()) {
      return;
    }
    const v = this.form.getRawValue();
    this.form.disable();
    this.recogida.emit(
      new Configuracion(v.nombre.trim(), v.apellido.trim(), Number(v.rango), Number(v.intentos)),
    );
  }
}
