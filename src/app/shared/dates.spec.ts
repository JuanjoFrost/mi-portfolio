import { formatDate, humanizeMonths, monthsBetween } from './dates';

describe('dates', () => {
  it('should count the first and last month, like LinkedIn does', () => {
    // Valores tomados del propio perfil de LinkedIn
    expect(monthsBetween('2024-07', '2025-09')).toBe(15); // 1 año 3 meses
    expect(monthsBetween('2022-03', '2024-06')).toBe(28); // 2 años 4 meses
    expect(monthsBetween('2021-12', '2022-02')).toBe(3); // 3 meses
    expect(monthsBetween('2017-07', '2021-09')).toBe(51); // 4 años 3 meses
    expect(monthsBetween('2026-04', '2026-08')).toBe(5); // 5 meses
  });

  it('should humanize durations in both languages', () => {
    expect(humanizeMonths(15, 'es')).toBe('1 año y 3 meses');
    expect(humanizeMonths(15, 'en')).toBe('1 year 3 months');
    expect(humanizeMonths(12, 'es')).toBe('1 año');
    expect(humanizeMonths(24, 'es')).toBe('2 años');
    expect(humanizeMonths(1, 'en')).toBe('1 month');
    expect(humanizeMonths(11, 'es')).toBe('11 meses');
  });

  it('should format both year-only and year-month values', () => {
    expect(formatDate('2026-04', 'es')).toBe('abr. 2026');
    expect(formatDate('2026-04', 'en')).toBe('Apr 2026');
    expect(formatDate('2018', 'es')).toBe('2018');
  });
});
