/**
 * Convert a Nigerian local number (e.g. 08023722940) to international digits (2348023722940),
 * suitable for `tel:` and `wa.me` links.
 */
export const toInternationalNg = (local: string): string => {
  const digits = local.replace(/\D/g, '');
  return digits.startsWith('0') ? `234${digits.slice(1)}` : digits;
};

/** Human-friendly format: 0802 372 2940 */
export const formatNgPhone = (local: string): string => {
  const d = local.replace(/\D/g, '');
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : local;
};
