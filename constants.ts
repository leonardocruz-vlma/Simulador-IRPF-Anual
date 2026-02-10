
import { TaxBracket } from './types';

// DEDUCTION LIMITS (Based on the Excel image provided)
export const DEDUCTION_PER_DEPENDENT = 2275.08;
export const EDUCATION_LIMIT_PER_PERSON = 3561.50;

// PROGRESSIVE TABLE (Based on the Excel image provided)
// Fix: Removed 'cumulativeMax' property which was not defined in the TaxBracket interface.
export const TAX_BRACKETS: TaxBracket[] = [
  { limit: 28467.20, rate: 0 },
  { limit: 33919.80, rate: 0.075 },
  { limit: 45012.60, rate: 0.15 },
  { limit: 55976.16, rate: 0.225 },
  { limit: Infinity, rate: 0.275 },
];
