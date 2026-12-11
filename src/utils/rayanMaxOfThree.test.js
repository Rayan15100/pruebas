// src/utils/rayanMaxOfThree.test.js
import { describe, it, expect } from 'vitest';
import { maxOfThree } from './rayanMaxOfThree';

describe('Función maxOfThree - Pruebas de Caja Blanca', () => {
  it('Camino 1: El primer número es el mayor', () => {
    expect(maxOfThree(5, 3, 1)).toBe(5);
  });

  it('Camino 2: El segundo número es el mayor', () => {
    expect(maxOfThree(2, 8, 4)).toBe(8);
  });

  it('Camino 3: El tercer número es el mayor', () => {
    expect(maxOfThree(1, 4, 9)).toBe(9);
  });
});