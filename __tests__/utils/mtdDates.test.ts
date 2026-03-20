import {
  taxYearForDate,
  quartersForTaxYear,
  quarterForDate,
  daysUntil,
  deadlineStatus,
  upcomingDeadlines,
  toISO,
  fromISO,
  taxYearLabel,
} from '@/utils/mtdDates';

describe('mtdDates', () => {
  describe('taxYearForDate', () => {
    it('returns previous year for dates before 6 April', () => {
      const april5 = new Date(2025, 3, 5);
      expect(taxYearForDate(april5)).toBe(2024);
    });

    it('returns current year for dates on or after 6 April', () => {
      const april6 = new Date(2025, 3, 6);
      expect(taxYearForDate(april6)).toBe(2025);
    });

    it('returns current year for January dates', () => {
      const january = new Date(2025, 0, 15);
      expect(taxYearForDate(january)).toBe(2024);
    });
  });

  describe('quartersForTaxYear', () => {
    it('returns 4 quarters for a given year', () => {
      const quarters = quartersForTaxYear(2025);
      expect(quarters).toHaveLength(4);
    });

    it('has correct Q1 dates', () => {
      const quarters = quartersForTaxYear(2025);
      expect(quarters[0]).toEqual({
        quarter: 1,
        taxYear: '25-26',
        periodStart: '2025-04-06',
        periodEnd: '2025-07-05',
        submissionDeadline: '2025-08-07',
        label: 'Q1: 6 Apr 2025 - 5 Jul 2025',
      });
    });
  });

  describe('quarterForDate', () => {
    it('correctly identifies Q1 dates', () => {
      const date = new Date(2025, 4, 15);
      const quarter = quarterForDate(date);
      expect(quarter.quarter).toBe(1);
    });

    it('correctly identifies Q2 dates', () => {
      const date = new Date(2025, 7, 15);
      const quarter = quarterForDate(date);
      expect(quarter.quarter).toBe(2);
    });
  });

  describe('daysUntil', () => {
    it('returns negative for past dates', () => {
      const pastDate = '2020-01-01';
      expect(daysUntil(pastDate)).toBeLessThan(0);
    });

    it('returns positive for future dates', () => {
      const futureDate = '2099-12-31';
      expect(daysUntil(futureDate)).toBeGreaterThan(0);
    });
  });

  describe('deadlineStatus', () => {
    it('returns overdue for past dates', () => {
      expect(deadlineStatus('2020-01-01')).toBe('overdue');
    });
  });

  describe('upcomingDeadlines', () => {
    it('returns at least 8 items for 2 years', () => {
      const deadlines = upcomingDeadlines(2);
      expect(deadlines.length).toBeGreaterThanOrEqual(8);
    });
  });

  describe('taxYearLabel', () => {
    it('formats year correctly', () => {
      expect(taxYearLabel(2025)).toBe('25-26');
    });
  });
});
