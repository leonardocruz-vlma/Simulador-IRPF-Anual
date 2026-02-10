
import { TaxData, CalculationResult } from '../types';
import { 
  TAX_BRACKETS, 
  DEDUCTION_PER_DEPENDENT, 
  EDUCATION_LIMIT_PER_PERSON 
} from '../constants';

export const calculateIRPF = (data: TaxData): CalculationResult => {
  const {
    taxableIncome,
    officialPension,
    dependentsCount,
    alimentandosCount,
    educationExpenses,
    medicalExpenses,
    alimony,
    otherDeductions,
  } = data;

  // 1. Calcular Deduções
  const dependentsDeduction = dependentsCount * DEDUCTION_PER_DEPENDENT;
  
  // Limite de instrução: Titular + Dependentes + Alimentandos
  const totalPeopleForEducation = 1 + dependentsCount + alimentandosCount;
  const educationLimit = EDUCATION_LIMIT_PER_PERSON * totalPeopleForEducation;
  const educationDeduction = Math.min(educationExpenses, educationLimit);

  const totalDeductions = 
    officialPension + 
    dependentsDeduction + 
    educationDeduction + 
    medicalExpenses + 
    alimony + 
    otherDeductions;

  // 2. Base de Cálculo
  const calculationBase = Math.max(0, taxableIncome - totalDeductions);

  // 3. Cálculo por Faixas (Tabela Progressiva)
  let remainingBase = calculationBase;
  const taxByBrackets: CalculationResult['taxByBrackets'] = [];
  let totalTaxFromTable = 0;

  for (let i = 0; i < TAX_BRACKETS.length; i++) {
    const current = TAX_BRACKETS[i];
    const previousLimit = i === 0 ? 0 : TAX_BRACKETS[i - 1].limit;
    
    const bracketSize = current.limit - previousLimit;
    const baseInBracket = Math.max(0, Math.min(remainingBase, bracketSize));
    const taxInBracket = baseInBracket * current.rate;
    
    taxByBrackets.push({
      bracket: i + 1,
      baseValue: baseInBracket,
      taxValue: taxInBracket,
      rate: current.rate
    });

    totalTaxFromTable += taxInBracket;
    remainingBase -= baseInBracket;
  }

  // 4. Imposto Efetivo (Lógica da Linha 32 do Excel)
  // =SE(E2<=60000;0;SE(E2>=88200,01;G28;G28-(8429,73-(0,095575*E2))))
  let effectiveTax = 0;
  if (taxableIncome <= 60000) {
    effectiveTax = 0;
  } else if (taxableIncome >= 88200.01) {
    effectiveTax = totalTaxFromTable;
  } else {
    const adjustment = 8429.73 - (0.095575 * taxableIncome);
    effectiveTax = Math.max(0, totalTaxFromTable - adjustment);
  }

  const effectiveRate = taxableIncome > 0 ? (effectiveTax / taxableIncome) * 100 : 0;

  return {
    totalDeductions,
    calculationBase,
    taxByBrackets,
    totalTax: totalTaxFromTable,
    effectiveTax,
    effectiveRate
  };
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};
