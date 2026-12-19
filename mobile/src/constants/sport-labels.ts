const SPORT_LABELS: Record<string, string> = {
  football: 'Futbol',
  basketball: 'Basketbol',
  running: 'Koşu',
  swimming: 'Yüzme',
  triathlon: 'Triatlon',
};

export function sportLabel(sport: string): string {
  return SPORT_LABELS[sport.toLowerCase()] ?? sport;
}
