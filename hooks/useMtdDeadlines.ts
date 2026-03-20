import { useMemo } from 'react';
import { upcomingDeadlines } from '@/utils/mtdDates';
import { DeadlineItem } from '@/types/mtd';

export const useMtdDeadlines = (lookAheadYears: number = 2) => {
  const deadlines = useMemo(() => upcomingDeadlines(lookAheadYears), [lookAheadYears]);

  const overdue = useMemo(
    () => deadlines.filter((d) => d.status === 'overdue'),
    [deadlines]
  );

  const urgent = useMemo(
    () => deadlines.filter((d) => d.status === 'urgent'),
    [deadlines]
  );

  const upcoming = useMemo(
    () => deadlines.filter((d) => d.status === 'soon' || d.status === 'ok'),
    [deadlines]
  );

  const nextDeadline = useMemo(() => deadlines[0], [deadlines]);

  return {
    deadlines,
    overdue,
    urgent,
    upcoming,
    nextDeadline,
  };
};
