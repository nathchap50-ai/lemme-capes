/** Identifiant unique lisible : `<prefixe>-<horodatage base36>-<aléa>`. */
export function identifiant(prefixe: string): string {
  const alea = Math.random().toString(36).slice(2, 8);
  return `${prefixe}-${Date.now().toString(36)}-${alea}`;
}
