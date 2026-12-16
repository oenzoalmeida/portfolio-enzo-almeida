export function estimate(watts, hours, days) {
  if (!Number.isFinite(watts) || watts < 0 || watts > 10000 ||
      !Number.isFinite(hours) || hours < 0 || hours > 24 ||
      !Number.isInteger(days) || days < 1 || days > 366) return null;
  return watts * hours * days / 1000;
}
