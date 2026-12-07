/** "rd 204", "RD-204" and "rd204" are the same vehicle; a partial number finds nothing. */
export function findVehicle<T extends { id: string }>(list: readonly T[], input: string): T | undefined {
  const key = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return list.find((vehicle) => key(vehicle.id) === key(input));
}

/** A year paid at once costs ten months; returns the price per month. */
export const monthlyPrice = (price: number, yearly: boolean) => (yearly ? Math.round((price * 1000) / 12) / 100 : price);
