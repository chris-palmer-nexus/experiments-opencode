export function calculateNights(checkIn: string, checkOut: string): number {
  return Math.ceil(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );
}

export function calculateTotalPrice(
  pricePerNight: number,
  numberOfRooms: number,
  nights: number
): number {
  return pricePerNight * numberOfRooms * nights;
}

export function calculateCommission(
  supplierPrice: number,
  markupPercent: number
): number {
  return supplierPrice * (markupPercent / 100);
}

export function calculateBonus(
  promoBonus: number,
  numberOfRooms: number,
  nights: number
): number {
  return promoBonus * numberOfRooms * nights;
}

export function calculateProfit(
  pricePerNight: number,
  numberOfRooms: number,
  nights: number,
  markupPercent: number,
  promoBonus: number
): number {
  const supplierPrice = pricePerNight * numberOfRooms * nights;
  const commission = calculateCommission(supplierPrice, markupPercent);
  const bonus = calculateBonus(promoBonus, numberOfRooms, nights);
  return commission + bonus;
}

export function generateId(prefix: string): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
