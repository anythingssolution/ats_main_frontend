// Offline teaching examples based on the clinic onboarding defaults.
// The real clinic can configure the pattern, durations and fees independently.
export const visits = {
  follow: { label: 'Follow-up', name: 'Follow-up Visit', minutes: 7, fee: 100 },
  first: { label: 'First visit', name: 'First Consultation', minutes: 10, fee: 200 },
  acute: { label: 'Acute', name: 'Acute Treatment', minutes: 5, fee: 150 },
  chronic: { label: 'Chronic', name: 'Chronic Case Discussion', minutes: 13, fee: 300 },
};
export type Visit = keyof typeof visits;
export const visitKeys = Object.keys(visits) as Visit[];
export const cycle: Visit[] = ['follow', 'follow', 'follow', 'follow', 'first', 'acute'];
export const minutesByType = {
  follow: visits.follow.minutes,
  first: visits.first.minutes,
  acute: visits.acute.minutes,
  chronic: visits.chronic.minutes,
};
export type Row = { number: number; type: Visit; time: string; minutes: number };
export function layout(start: string, end: string, durations = minutesByType) {
  const toMinutes = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
  const clock = (n: number) =>
    String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  const valid = (s: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
  if (
    !valid(start) ||
    !valid(end) ||
    visitKeys.some((k) => !Number.isInteger(durations[k]) || durations[k] < 1 || durations[k] > 180)
  )
    return [];
  let next = toMinutes(start);
  const stop = toMinutes(end),
    rows: Row[] = [];
  const reserve = stop - next >= durations.chronic ? durations.chronic : 0;
  function add(type: Visit) {
    rows.push({ type, minutes: durations[type], time: clock(next), number: rows.length + 1 });
    next += durations[type];
  }
  while (next < stop - reserve) {
    const type = cycle[rows.length % cycle.length];
    if (next + durations[type] > stop - reserve) break;
    add(type);
  }
  if (reserve) add('chronic');
  return rows;
}
export function availability(row: Row, chosen: Visit, taken: number[]) {
  return taken.includes(row.number) ? 'Booked' : row.type === chosen ? 'Available' : 'Reserved';
}
export function registerCsv(rows: Row[]) {
  return [
    'Token,Estimated start,Visit,Minutes,Patient ID,Approval,Check-in',
    ...rows.map((r) => [r.number, r.time, visits[r.type].name, r.minutes, '', '', ''].join(',')),
  ].join('\r\n');
}
