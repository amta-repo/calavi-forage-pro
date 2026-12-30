import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/landing';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Forage d’eau à Abomey-Calavi : devis 2026 | Calavi Forage Pro' },
    { name: 'description', content: 'Forage d’eau à Abomey-Calavi, Godomey, Akassato et Togba. Découvrez les étapes, les prix indicatifs 2026 et demandez votre devis gratuit sur WhatsApp.' },
    { property: 'og:title', content: 'Calavi Forage Pro — De l’eau chez vous, un devis clair.' },
    { property: 'og:description', content: 'Votre projet de forage à Abomey-Calavi. Maison, immeuble ou ferme : demandez un devis sur WhatsApp.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'fr_BJ' },
    { property: 'og:url', content: '/' },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: '/' }] }),
  component: Landing,
});
