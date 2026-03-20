import {
  estimateTax,
  projectFullYearTax,
  formatGBP,
  formatPercent,
  RATES_2025_26,
} from '@/utils/mtdTaxCalc';

describe('mtdTaxCalc', () => {
  describe('estimateTax', () => {
    it('returns all zeros for zero income', () => {
      const result = estimateTax(0, 0);
      expect(result.grossIncome).toBe(0);
      expect(result.totalIncomeTax).toBe(0);
      expect(result.totalNI).toBe(0);
    });

    it('returns no tax for income below personal allowance', () => {
      const result = estimateTax(10000, 0);
      expect(result.taxableProfit).toBe(0);
      expect(result.totalIncomeTax).toBe(0);
    });

    it('calculates basic rate tax correctly', () => {
      const result = estimateTax(20000, 0);
      const expectedTaxable = 20000 - RATES_2025_26.personalAllowance;
      expect(result.basicRateTax).toBe(expectedTaxable * 0.20);
    });

    it('calculates higher rate tax for income above threshold', () => {
      const result = estimateTax(60000, 0);
      expect(result.higherRateTax).toBeGreaterThan(0);
    });

    it('calculates class 2 NI at threshold', () => {
      const result = estimateTax(12570, 0);
      expect(result.class2NI).toBeGreaterThan(0);
    });

    it('does not charge class 2 NI below threshold', () => {
      const result = estimateTax(12569, 0);
      expect(result.class2NI).toBe(0);
    });

    it('handles expenses reducing profit', () => {
      const result = estimateTax(30000, 10000);
      expect(result.netProfit).toBe(20000);
    });
  });

  describe('projectFullYearTax', () => {
    it('projects Q1 data correctly', () => {
      const result = projectFullYearTax(1, 5000, 1000);
      expect(result.grossIncome).toBe(20000);
    });
  });

  describe('formatGBP', () => {
    it('formats positive amounts', () => {
      expect(formatGBP(1234.5)).toBe('£1,234.50');
    });

    it('formats zero', () => {
      expect(formatGBP(0)).toBe('£0.00');
    });
  });

  describe('formatPercent', () => {
    it('formats rate as percentage', () => {
      expect(formatPercent(0.213)).toBe('21.3%');
    });
  });
});
