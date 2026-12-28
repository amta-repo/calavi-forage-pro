import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/landing';
export const Route = createFileRoute('/forage-eau-abomey-calavi')({
  head: () => ({ meta: [
    { title: 'Forage d’eau à Abomey-Calavi : devis 2026 | Calavi Forage Pro' },
    { name: 'description', content: 'Forage d’eau à Abomey-Calavi, Godomey, Akassato et Togba : étapes, équipements, prix indicatifs 2026. Devis gratuit sur WhatsApp.' },
    { property: 'og:title', content: 'Forage d’eau à Abomey-Calavi | Calavi Forage Pro' },
    { property: 'og:description', content: 'De l’eau chez vous, avec un devis clair. Découvrez nos repères pour votre forage et contactez-nous sur WhatsApp.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: '/forage-eau-abomey-calavi' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: '/forage-eau-abomey-calavi' }] }),
  component: Landing,
});
