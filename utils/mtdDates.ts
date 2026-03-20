import { format, parseISO, differenceInCalendarDays, startOfDay } from 'date-fns';
import { TaxQuarter, TaxYear, DeadlineStatus, DeadlineItem } from '@/types/mtd';

export const toISO = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const fromISO = (s: string): Date => {
  return parseISO(s);
};

export const taxYearForDate = (date: Date): number => {
  const year = date.getFullYear();
  const aprilSixth = new Date(year, 3, 6);
  if (date < aprilSixth) {
    return year - 1;
  }
  return year;
};

export const taxYearLabel = (startYear: number): string => {
  const shortStart = String(startYear).slice(-2);
  const shortEnd = String(startYear + 1).slice(-2);
  return `${shortStart}-${shortEnd}`;
};

export const currentTaxYearStart = (): number => {
  return taxYearForDate(new Date());
};

export const quartersForTaxYear = (startYear: number): TaxQuarter[] => {
  const year = startYear;
  const nextYear = startYear + 1;

  return [
    {
      quarter: 1,
      taxYear: taxYearLabel(year),
      periodStart: `${year}-04-06`,
      periodEnd: `${year}-07-05`,
      submissionDeadline: `${year}-08-07`,
      label: `Q1: 6 Apr ${year} - 5 Jul ${year}`,
    },
    {
      quarter: 2,
      taxYear: taxYearLabel(year),
      periodStart: `${year}-07-06`,
      periodEnd: `${year}-10-05`,
      submissionDeadline: `${year}-11-07`,
      label: `Q2: 6 Jul ${year} - 5 Oct ${year}`,
    },
    {
      quarter: 3,
      taxYear: taxYearLabel(year),
      periodStart: `${year}-10-06`,
      periodEnd: `${nextYear}-01-05`,
      submissionDeadline: `${nextYear}-02-07`,
      label: `Q3: 6 Oct ${year} - 5 Jan ${nextYear}`,
    },
    {
      quarter: 4,
      taxYear: taxYearLabel(year),
      periodStart: `${nextYear}-01-06`,
      periodEnd: `${nextYear}-04-05`,
      submissionDeadline: `${nextYear}-05-07`,
      label: `Q4: 6 Jan ${nextYear} - 5 Apr ${nextYear}`,
    },
  ];
};

export const buildTaxYear = (startYear: number): TaxYear => {
  const nextYear = startYear + 1;
  const yearAfter = startYear + 2;

  return {
    label: taxYearLabel(startYear),
    start: `${startYear}-04-06`,
    end: `${nextYear}-04-05`,
    finalDeclarationDeadline: `${yearAfter}-01-31`,
    quarters: quartersForTaxYear(startYear),
  };
};

export const currentTaxYear = (): TaxYear => {
  return buildTaxYear(currentTaxYearStart());
};

export const quarterForDate = (date: Date): TaxQuarter => {
  const taxYearStart = taxYearForDate(date);
  const quarters = quartersForTaxYear(taxYearStart);
  const dateISO = toISO(date);

  for (const quarter of quarters) {
    if (dateISO >= quarter.periodStart && dateISO <= quarter.periodEnd) {
      return quarter;
    }
  }

  return quarters[0];
};

export const daysUntil = (isoDeadline: string): number => {
  const deadline = parseISO(isoDeadline);
  const today = startOfDay(new Date());
  return differenceInCalendarDays(deadline, today);
};

export const deadlineStatus = (isoDeadline: string): DeadlineStatus => {
  const days = daysUntil(isoDeadline);
  if (days < 0) return 'overdue';
  if (days <= 14) return 'urgent';
  if (days <= 30) return 'soon';
  return 'ok';
};

export const formatDeadline = (isoDeadline: string): string => {
  return format(parseISO(isoDeadline), 'd MMMM yyyy');
};

export const upcomingDeadlines = (lookAheadYears: number = 2): DeadlineItem[] => {
  const currentYearStart = currentTaxYearStart();
  const deadlines: DeadlineItem[] = [];

  for (let i = 0; i < lookAheadYears; i++) {
    const yearStart = currentYearStart + i;
    const taxYear = buildTaxYear(yearStart);

    for (const quarter of taxYear.quarters) {
      const days = daysUntil(quarter.submissionDeadline);
      if (days > -90) {
        deadlines.push({
          type: 'quarterly',
          label: `Q${quarter.quarter} Submission`,
          deadline: quarter.submissionDeadline,
          deadlineFormatted: formatDeadline(quarter.submissionDeadline),
          daysUntil: days,
          status: deadlineStatus(quarter.submissionDeadline),
          taxYear: taxYear.label,
          quarter: quarter.quarter,
        });
      }
    }

    const days = daysUntil(taxYear.finalDeclarationDeadline);
    if (days > -90) {
      deadlines.push({
        type: 'final_declaration',
        label: 'Final Declaration',
        deadline: taxYear.finalDeclarationDeadline,
        deadlineFormatted: formatDeadline(taxYear.finalDeclarationDeadline),
        daysUntil: days,
        status: deadlineStatus(taxYear.finalDeclarationDeadline),
        taxYear: taxYear.label,
      });
    }
  }

  return deadlines.sort((a, b) => a.deadline.localeCompare(b.deadline));
};
