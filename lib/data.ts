export interface FoodLogEntry {
  id: string;
  date: string;
  item: string;
  category: 'produce' | 'dairy' | 'meat' | 'grains' | 'other';
  weightOz: number;
  disposedBy: 'compost' | 'trash' | 'donated';
}

export interface CompostLocation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  distanceMi: number;
  accepts: string[];
  type: 'drop-off' | 'community-garden';
}

export const userStats = {
  totalDivertedLbs: 142.3,
  methanePreventedKg: 18.9,
  streakDays: 12,
  logsThisWeek: 24,
  mostWastedCategory: 'produce' as const,
  sundayProduceWastePct: 40,
  co2EquivalentMilesDriven: 47,
};

export const recentLogs: FoodLogEntry[] = [
  { id: '1', date: '2025-05-12', item: 'Banana peels', category: 'produce', weightOz: 4.2, disposedBy: 'compost' },
  { id: '2', date: '2025-05-12', item: 'Apple core', category: 'produce', weightOz: 2.1, disposedBy: 'compost' },
  { id: '3', date: '2025-05-11', item: 'Stale bread heels', category: 'grains', weightOz: 3.8, disposedBy: 'compost' },
  { id: '4', date: '2025-05-11', item: 'Lettuce leaves', category: 'produce', weightOz: 5.0, disposedBy: 'compost' },
  { id: '5', date: '2025-05-10', item: 'Yogurt (expired)', category: 'dairy', weightOz: 6.0, disposedBy: 'compost' },
  { id: '6', date: '2025-05-09', item: 'Cooked rice', category: 'grains', weightOz: 8.1, disposedBy: 'trash' },
  { id: '7', date: '2025-05-09', item: 'Orange rinds', category: 'produce', weightOz: 3.3, disposedBy: 'compost' },
];

export const compostLocations: CompostLocation[] = [
  { id: 'c1', name: 'Elm Street Community Garden', address: '1423 Elm St', lat: 45.52, lng: -122.68, distanceMi: 0.4, accepts: ['fruits', 'vegetables', 'coffee grounds', 'egg shells'], type: 'community-garden' },
  { id: 'c2', name: 'Metro Central Compost Drop-off', address: '626 NW 18th Ave', lat: 45.53, lng: -122.69, distanceMi: 0.9, accepts: ['all food scraps', 'yard debris'], type: 'drop-off' },
  { id: 'c3', name: 'Sunnyside Environmental School Garden', address: '3421 SE 18th Ave', lat: 45.49, lng: -122.65, distanceMi: 1.7, accepts: ['fruits', 'vegetables'], type: 'community-garden' },
  { id: 'c4', name: 'Lents Community Compost Hub', address: '9200 SE 91st Ave', lat: 45.46, lng: -122.57, distanceMi: 2.0, accepts: ['all food scraps', 'yard debris', 'paper towels'], type: 'drop-off' },
];

export const weeklyPattern = [
  { day: 'Mon', wasteLbs: 1.2 },
  { day: 'Tue', wasteLbs: 0.8 },
  { day: 'Wed', wasteLbs: 1.5 },
  { day: 'Thu', wasteLbs: 0.9 },
  { day: 'Fri', wasteLbs: 2.1 },
  { day: 'Sat', wasteLbs: 3.4 },
  { day: 'Sun', wasteLbs: 4.2 },
];

export const narrativeData = {
  headline: 'Your kitchen, unmapped',
  subtitle: 'One student\'s food waste log reveals a pattern — and a path toward a neighborhood composting network.',
  heroNumber: '142',
  heroUnit: 'lbs diverted',
  lede: 'Over the past three months, a pilot group of 18 students logged every banana peel, apple core, and leftover grain that passed through their kitchens. The result: 142 pounds of organic material kept out of landfills, and an estimated 18.9 kilograms of methane emissions prevented — equivalent to driving 47 fewer miles in a gasoline car.',
  paragraphs: [
    'The tracker, built as part of a sustainability seminar at a Pacific Northwest university, asks participants to photograph or manually log each item they discard. The app categorizes scraps by type — produce, dairy, meat, grains — and calculates the environmental impact using EPA emissions factors. By early May, the cohort had logged over 400 individual entries, with produce waste accounting for 62% of the total volume.',
    'But the numbers only tell part of the story. When the team mapped the locations of logged items against the students\' home addresses, a striking pattern emerged: nearly 70% of all compostable waste was generated within two miles of at least one existing community garden or drop-off site. The problem wasn\'t access — it was awareness. "I had no idea there was a compost hub four blocks from my apartment," one participant wrote in a follow-up survey.',
    'The app now surfaces those nearby locations in real time, displaying a map of composting drop-off points and community gardens within a 2-mile radius. Users can see which sites accept fruit scraps, eggshells, or yard debris, and get walking or biking directions. Since the map feature launched in mid-April, the share of logged waste that went to compost rather than trash rose from 54% to 81%.',
    'Gamification elements — streak counters, weekly impact summaries, and pattern alerts — have helped sustain engagement. The system surfaces insights like "you waste 40% more produce on Sundays" (a pattern driven by weekend meal prep discard) and "your Tuesday coffee grounds alone saved 0.3 kg of methane this month." Students report that the real-time feedback loop has shifted their behavior more than any guilt-inducing statistic ever did.',
    'The project is now expanding to three more campuses this fall, with plans to integrate with municipal composting programs. Organizers hope the combination of personal tracking and hyperlocal infrastructure maps can turn individual guilt into collective action — one banana peel at a time.',
  ],
};

export const methodologyNote = 'Methane emissions calculated using EPA\'s Waste Reduction Model (WARM), version 16. Food categories follow the EPA\'s food waste categorization framework. Distance calculations use the Haversine formula based on user-provided home addresses and publicly listed compost site coordinates. The 40% Sunday produce waste figure is derived from the pilot cohort\'s self-reported logs between February 1 and May 12, 2025.';
// works
