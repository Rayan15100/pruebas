// src/utils/validateText.test.js
import { describe, it, expect } from 'vitest';
import { validateText } from './validateText';

describe('Función validateText - Particiones de Equivalencia', () => {
  it('Partición Válida: Cadena alfabética entre 6 y 10 caracteres', () => {
    expect(validateText('Prueba')).toBe(true);
  });
  
  it('Partición Inválida: Cadena que contiene números o símbolos', () => {
    expect(validateText('Prueb4')).toBe(false);
  });
  
  it('Partición Inválida: Cadena corta (menos de 6 caracteres)', () => {
    expect(validateText('Hola')).toBe(false);
  });
  
  it('Partición Inválida: Cadena larga (más de 10 caracteres)', () => {
    expect(validateText('EstaCadenaEsMuyLarga')).toBe(false);
  });
});