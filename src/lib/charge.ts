/** Above this level a battery takes in power much more slowly. */
const SLOW_ABOVE = 80;
const SLOW_SHARE = 0.4;
/** Share of a charger's rated power that usually reaches the car. */
const REAL_SHARE = 0.8;
/** A battery takes about this many times its own size, in kW. */
const MAX_RATE = 1.6;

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
  const slow = Math.max(0, to - Math.max(from, SLOW_ABOVE));
  const quick = to - from - slow;
  const kwhPerPercent = batteryKwh / 100;

  return {
    kwh: (to - from) * kwhPerPercent,
    minutes: ((quick + slow / SLOW_SHARE) * kwhPerPercent * 60) / power,
  };
}
