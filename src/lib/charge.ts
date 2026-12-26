/** Above this level a battery takes in power much more slowly. */
const SLOW_ABOVE = 80;
const SLOW_SHARE = 0.4;
/** Up to this power, in kW, a charger is never too fast for a battery. */
const GENTLE_KW = 22;
/** Share of a charger's rated power that usually reaches the car. */
const REAL_SHARE = 0.8;
/**
 * Most cars that are sold in Iran take about as many kW as their battery has
 * kWh. The KMC EJ7, for example, needs 48 minutes to 80%.
 */
const MAX_RATE = 1;

/** Rough energy (kWh) and time (minutes) to charge between two levels in %. */
export function estimateCharge({
  from,
  to,
  batteryKwh,
  chargerKw,
}: {
  from: number;
  to: number;
  batteryKwh: number;
  chargerKw: number;
}) {
  const power = Math.min(chargerKw * REAL_SHARE, batteryKwh * MAX_RATE);
  const slow =
    chargerKw > GENTLE_KW ? Math.max(0, to - Math.max(from, SLOW_ABOVE)) : 0;
  const quick = to - from - slow;
  const kwhPerPercent = batteryKwh / 100;

  return {
    kwh: (to - from) * kwhPerPercent,
    minutes: ((quick + slow / SLOW_SHARE) * kwhPerPercent * 60) / power,
  };
}
