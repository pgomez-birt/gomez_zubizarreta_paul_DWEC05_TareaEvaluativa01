import { calcularPista } from './pista';

describe('calcularPista', () => {
  // Ejemplo del enunciado: rango 5, número secreto 3.
  const secreto = 3;

  it('devuelve "Te pasaste" si el número es mayor', () => {
    expect(calcularPista(4, secreto)).toEqual({ texto: 'Te pasaste', tipo: 'pasaste' });
  });

  it('devuelve "Caliente" si es una unidad menor', () => {
    expect(calcularPista(2, secreto).tipo).toBe('caliente');
  });

  it('devuelve "Templado" si es dos unidades menor', () => {
    expect(calcularPista(1, secreto).tipo).toBe('templado');
  });

  it('devuelve "Frío" si es tres o más unidades menor', () => {
    expect(calcularPista(0, secreto).tipo).toBe('frio');
    expect(calcularPista(0, 9).tipo).toBe('frio');
  });

  it('devuelve "Has Ganado" si acierta', () => {
    expect(calcularPista(3, secreto)).toEqual({ texto: 'Has Ganado', tipo: 'ganado' });
  });
});
