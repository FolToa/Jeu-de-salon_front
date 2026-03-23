export function simplifyString(value: string): string {
  return value
    .normalize("NFD")                 // enlève les accents
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "")              // enlève les espaces
    .replace(/[^a-zA-Z0-9]/g, "")     // enlève caractères spéciaux
    .toLowerCase();
}
