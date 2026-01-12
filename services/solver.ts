
import { Operator } from '../types';

/**
 * Checks if a set of numbers can reach a target using only integer steps.
 * This is used for generating hints.
 */
export function solveInteger24(numbers: number[]): string | null {
  if (numbers.length === 1) {
    return Math.abs(numbers[0] - 24) < 1e-6 ? numbers[0].toString() : null;
  }

  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      if (i === j) continue;

      const a = numbers[i];
      const b = numbers[j];
      const remaining = numbers.filter((_, idx) => idx !== i && idx !== j);

      // Try each operator
      const ops: { op: Operator; val: number; exp: string }[] = [
        { op: '+', val: a + b, exp: `(${a} + ${b})` },
        { op: '-', val: a - b, exp: `(${a} - ${b})` },
        { op: '*', val: a * b, exp: `(${a} * ${b})` },
      ];

      // Integer check for division
      if (b !== 0 && a % b === 0) {
        ops.push({ op: '/', val: a / b, exp: `(${a} / ${b})` });
      }

      for (const attempt of ops) {
        const result = solveInteger24([...remaining, attempt.val]);
        if (result) {
          return result.includes('(') ? result.replace(attempt.val.toString(), attempt.exp) : attempt.exp;
        }
      }
    }
  }

  return null;
}
