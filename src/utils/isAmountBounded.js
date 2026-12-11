// src/utils/isAmountBounded.js
export const isAmountBounded = (valor) => {
  if (valor >= 1 && valor <= 1000) {
    return true;
  }
  return false;
};