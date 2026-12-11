import { describe, it, expect } from 'vitest'
import { multi } from '../utils/multi'

describe('Pruebas de la función multi', () => {

  // a) Comprobar que multi es una función
  it('multi debe ser una función', () => {
    expect(typeof multi).toBe('function')
  })

  // b) Multiplicar dos números positivos
  it('Multiplica dos números positivos', () => {
    expect(multi(2, 3)).toBe(6)
  })

  // c) Multiplicar dos números negativos
  it('Multiplica dos números negativos', () => {
    expect(multi(-2, -3)).toBe(6)
  })

  // d) Multiplicar un negativo y un positivo
  it('Multiplica un negativo y un positivo', () => {
    expect(multi(-2, 3)).toBe(-6)
  })

})