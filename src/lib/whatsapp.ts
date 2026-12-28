export const WHATSAPP_NUMBER = '2290191134672';
export const DEFAULT_MESSAGE = 'Bonjour, je souhaite un devis pour un forage à Abomey-Calavi.';
export function whatsappUrl(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export function quoteMessage(data: { name: string; phone: string; quartier: string; project: string }) {
  return `${DEFAULT_MESSAGE}\n\nNom : ${data.name.trim()}\nNuméro WhatsApp : ${data.phone.trim()}\nQuartier : ${data.quartier}\nProjet : ${data.project}`;
}
