// Race results, curated by hand. Newest first.
// Official results where known; otherwise the time recorded on Strava.
// `npm run strava -- <activities.csv>` lists likely races to add here.

export type RaceCategory = '5K' | 'Half' | '30K' | 'Marathon' | 'Relay leg';

export interface Race {
  date: string; // YYYY-MM-DD
  name: string;
  location?: string;
  category: RaceCategory;
  km: number;
  time: string; // h:mm:ss or mm:ss
  source: 'official' | 'strava';
  note?: string;
}

export const races: Race[] = [
  { date: '2025-05-18', name: '5 km relay race (ekiden)', category: '5K', km: 5, time: '24:29', source: 'strava' },
  { date: '2025-02-24', name: 'Osaka Marathon', location: 'Osaka', category: 'Marathon', km: 42.195, time: '4:46:52', source: 'strava', note: 'First marathon' },
  { date: '2024-11-10', name: 'NIPPON IT Charity Ekiden', category: 'Relay leg', km: 3.2, time: '14:49', source: 'strava' },
  { date: '2024-10-12', name: '30K at Kashiwa-no-ha Park', location: 'Kashiwa, Chiba', category: '30K', km: 30, time: '3:36:27', source: 'strava', note: 'Sunny' },
  { date: '2024-04-06', name: 'Komatsugawa Half Marathon', location: 'Tokyo', category: 'Half', km: 21.0975, time: '1:59:10', source: 'strava', note: 'First sub-2' },
  { date: '2024-01-21', name: 'Tamagawa Half Marathon 2024', location: 'Kawasaki, Kanagawa', category: 'Half', km: 21.0975, time: '2:05:54', source: 'strava', note: 'Rainy' },
  { date: '2023-10-07', name: 'Tokyo 30K Fall Tournament', location: 'Arakawa riverbed, Katsushika', category: '30K', km: 30, time: '3:24:00', source: 'official', note: 'First 30K' },
  { date: '2023-06-17', name: 'Marathon Festival, Showa Kinen Park', location: 'Tachikawa', category: 'Half', km: 21.0975, time: '2:19:35', source: 'official', note: 'Hot & humid' },
  { date: '2023-03-05', name: 'Miura International Marathon', location: 'Miura, Kanagawa', category: 'Half', km: 21.0975, time: '2:16:39', source: 'official', note: 'First half marathon' },
];

export const toSeconds = (t: string) => t.split(':').map(Number).reduce((acc, n) => acc * 60 + n, 0);

export function formatPace(r: Race): string {
  const s = Math.round(toSeconds(r.time) / r.km);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}/km`;
}

/** Fastest race per standard distance. */
export function personalBests(): Race[] {
  const order: RaceCategory[] = ['5K', 'Half', '30K', 'Marathon'];
  return order.flatMap((cat) => {
    const rs = races.filter((r) => r.category === cat);
    return rs.length ? [rs.reduce((a, b) => (toSeconds(b.time) < toSeconds(a.time) ? b : a))] : [];
  });
}

export const isPersonalBest = (r: Race) => personalBests().includes(r);
