
// Traduction via l'API gratuite MyMemory (sans clé)
export async function translate(text, source, target) {
  const clean = text.trim();
  if (!clean || source === target) return clean;
 
  // MyMemory limite chaque requête à 500 octets
  if (new TextEncoder().encode(clean).length > 500) {
    throw new Error("Texte trop long (500 octets maximum)");
  }
 
  const params = new URLSearchParams({ q: clean, langpair: `${source}|${target}` });
  const response = await fetch(`https://api.mymemory.translated.net/get?${params}`);
  if (!response.ok) throw new Error(`Erreur réseau : ${response.status}`);
 
  const data = await response.json();
  // En cas d'erreur (quota, langue inconnue), le détail est dans responseDetails
  if (Number(data.responseStatus) !== 200) {
    throw new Error(data.responseDetails || "Traduction impossible");
  }
  return data.responseData.translatedText;
}
 