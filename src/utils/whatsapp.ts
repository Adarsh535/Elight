export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/[^0-9]/g, '') || '919305691415';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone: string): string {
  const cleaned = phone.replace(/[^0-9+]/g, '') || '+919305691415';
  return `tel:${cleaned}`;
}
