
export interface TaxData {
  taxableIncome: number;
  officialPension: number;
  dependentsCount: number;
  alimentandosCount: number;
  educationExpenses: number;
  medicalExpenses: number;
  alimony: number;
  otherDeductions: number;
}

export interface TaxBracket {
  limit: number;
  rate: number;
}

export interface CalculationResult {
  totalDeductions: number;
  calculationBase: number;
  taxByBrackets: {
    bracket: number;
    baseValue: number;
    taxValue: number;
    rate: number;
  }[];
  totalTax: number;
  effectiveTax: number;
  effectiveRate: number;
}
