import { describe, expect, it } from 'vitest';
import { DEFAULT_MESSAGE, quoteMessage, whatsappUrl } from '@/lib/whatsapp';
describe('WhatsApp quote destination', () => {
  it('uses the supplied Benin number and exact prefilled message', () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe('https://wa.me/2290191134672');
    expect(url.searchParams.get('text')).toBe('Bonjour, je souhaite un devis pour un forage à Abomey-Calavi.');
  });
  it('includes the visitor details in the quote message', () => {
    expect(quoteMessage({ name: ' Jean ', phone: '+2290199999999', quartier: 'Togba', project: 'Maison personnelle' })).toBe(`${DEFAULT_MESSAGE}\n\nNom : Jean\nNuméro WhatsApp : +2290199999999\nQuartier : Togba\nProjet : Maison personnelle`);
  });
  it('encodes accented neighbourhoods and punctuation without changing the message', () => {
    const message = 'Bonjour, forage à Tankpè & étude.';
    expect(new URL(whatsappUrl(message)).searchParams.get('text')).toBe(message);
  });
});
