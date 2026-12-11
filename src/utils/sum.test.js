// src/utils/sum.test.js
import { describe, it, expect } from 'vitest';
import { sum } from './sum';

describe('sum', () => {
  it('suma 2 y 5 correctamente', () => {
    expect(sum(2, 3)).toBe(6);
  });
});