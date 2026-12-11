// src/utils/isAmountBounded.test.js
import { describe, it, expect } from 'vitest';
import { isAmountBounded } from './isAmountBounded';

describe('Función isAmountBounded - Particiones de Equivalencia', () => {
  it('Partición Inválida 1: Valores menores a 1 devuelven false', () => {
    expect(isAmountBounded(0)).toBe(false);
  });

  it('Partición Válida: Valores entre 1 y 1000 devuelven true', () => {
    expect(isAmountBounded(500)).toBe(true);
  });

  it('Partición Inválida 2: Valores mayores a 1000 devuelven false', () => {
    expect(isAmountBounded(1001)).toBe(false);
  });
});