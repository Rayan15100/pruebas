// src/utils/isApproved.test.js
import { describe, it, expect } from 'vitest';
import { isApproved } from './isApproved';

describe('Función isApproved - Particiones de Equivalencia', () => {
  it('Partición Inválida 1: Notas menores de 0 devuelden null', () => {
    expect(isApproved(-2)).toBe(null); // o .toBeNull()
  });

  it('Partición Válida (Suspenso): Notas entre 0 y 4.99 devuelven false', () => {
    expect(isApproved(4)).toBe(false);
  });

  it('Partición Válida (Aprobado): Notas entre 5 y 10 devuelven true', () => {
    expect(isApproved(7)).toBe(true);
  });

  it('Partición Inválida 2: Notas mayores de 10 devuelven null', () => {
    expect(isApproved(12)).toBe(null); // o .toBeNull()
  });
});