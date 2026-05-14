export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function calculateMethanePrevented(lbsDiverted: number): number {
  // EPA WARM factor: ~0.133 kg methane per lb food waste diverted from landfill
  return Math.round(lbsDiverted * 0.133 * 10) / 10;
}

export function co2EquivalentMiles(kgMethane: number): number {
  // Methane has ~28x GWP of CO2; avg passenger vehicle emits ~0.4 kg CO2/mile
  return Math.round((kgMethane * 28) / 0.4);
}
