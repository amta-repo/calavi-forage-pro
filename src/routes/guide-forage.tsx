import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Droplets, FileText, ShieldCheck, MapPin } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { faqs } from "@/lib/site-content";

export const Route = createFileRoute("/guide-forage")({
  head: () => ({
    meta: [
      { title: "Guide du forage à Abomey-Calavi : budget, eau & démarches | Calavi Forage Pro" },
      {
        name: "description",
        content:
          "Préparez votre forage au Bénin : étude du terrain, potabilité, pompe, budget indicatif et démarches. Des réponses claires et un contact humain.",
      },
      { property: "og:title", content: "Préparer son forage à Abomey-Calavi — le guide" },
      {
        property: "og:description",
        content:
          "Les points à vérifier avant de forer : profondeur, qualité de l’eau, budget et devis écrit.",
      },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "fr_BJ" },
      { property: "og:url", content: "/guide-forage" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "/guide-forage" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Bien préparer votre projet de forage à Abomey-Calavi",
          description:
            "Repères généraux sur le budget, la potabilité et la préparation d’un devis forage.",
          author: { "@type": "Organization", name: "Calavi Forage Pro" },
          publisher: { "@type": "Organization", name: "Calavi Forage Pro" },
          inLanguage: "fr",
          datePublished: "2026-12-30",
          dateModified: "2026-12-30",
        }),
      },
    ],
  }),
  component: Guide,
});

function Guide() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Calavi Forage Pro, accueil">
            <span className="brand-mark">
              <Droplets size={29} />
            </span>
            <span>
              CALAVI<span className="brand-sub">FORAGE PRO</span>
            </span>
          </Link>
          <Link to="/" className="guide-back">
            <ArrowLeft size={16} />
            Retour au site
          </Link>
        </div>
      </header>
      <main className="container guide-page">
        <div className="guide-intro">
          <span className="eyebrow">LE GUIDE · ABOMEY-CALAVI, BÉNIN</span>
          <h1>
            Bien préparer
            <br />
            <span>votre projet de forage.</span>
          </h1>
          <p>
            Un terrain étudié. Un débit mesuré. Une eau analysée. Voici les repères pour poser les
            bonnes questions avant les travaux.
          </p>
          <div className="guide-byline">
            Par Calavi Forage Pro · Informations générales revues le 30 décembre 2026
          </div>
        </div>
        <div className="guide-layout">
          <article>
            <section id="reponse">
              <h2>Ce qu’il faut retenir</h2>
              <p>
                Calavi Forage Pro accompagne les projets de forage d’eau à Abomey-Calavi et dans les
                environs : étude géophysique, forage et essai de pompage, pompe et château d’eau,
                analyse de l’eau et entretien.
              </p>
              <p>
                Ni une profondeur annoncée ni l’eau claire ne suffisent à garantir la potabilité. Le
                dimensionnement et le prix définitif dépendent de votre parcelle, de vos besoins et
                des résultats des tests.
              </p>
            </section>
            <section id="budget">
              <h2>Quel budget préparer ?</h2>
              <p>
                Pour une villa familiale, le site présente un repère de{" "}
                <strong>1 700 000 à 3 500 000 FCFA</strong> pour une installation complète. C’est
                une estimation tierce attribuée à Cafti Group (mai 2026), dans le document fourni
                pour ce site, et non un tarif de Calavi Forage Pro.
              </p>
              <p>
                Cette source n’a pas été vérifiée indépendamment. Les montants peuvent varier ;
                demandez un devis écrit après étude. L’analyse, les démarches et un éventuel
                traitement doivent être chiffrés séparément.
              </p>
            </section>
            <section id="questions">
              <h2>Les questions à poser avant de forer</h2>
              {faqs.map(([question, answer]) => (
                <div className="guide-answer" key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>
            <section id="devis-guide">
              <h2>Que transmettre pour un devis ?</h2>
              <ul>
                <li>Le quartier et la localisation de la parcelle.</li>
                <li>Le type de projet : maison, immeuble locatif ou agriculture.</li>
                <li>Le besoin en eau et les équipements existants.</li>
                <li>
                  Une description de l’accès de la machine, et si possible une photo non sensible du
                  terrain.
                </li>
              </ul>
              <p>
                Demandez que le devis distingue l’étude, le forage, le tubage, le débit attendu et
                testé, les équipements, l’analyse, les démarches et les conditions de reprise ou de
                garantie.
              </p>
            </section>
            <section id="sources">
              <h2>Sources et transparence</h2>
              <p>
                Les services et la zone d’intervention sont indiqués par Calavi Forage Pro. Les
                réponses techniques sont des repères généraux, pas un diagnostic de terrain ni un
                avis juridique.
              </p>
              <p>
                Référence réglementaire :{" "}
                <a
                  href="https://sgg.gouv.bj/doc/loi-2010-44/download"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  loi n° 2010-44 du 24 novembre 2010 portant gestion de l’eau en République du Bénin
                </a>
                , publiée par le Secrétariat général du Gouvernement. Vérifiez les démarches
                applicables à votre ouvrage auprès de la mairie ou des services chargés de l’eau.
              </p>
              <p>
                Nous ne publions pas de résultats de chantier, d’avis clients ou de garanties non
                documentés. L’image de la page d’accueil est une illustration, pas une photographie
                d’un chantier client.
              </p>
              <p>
                Une information à corriger ? Contactez-nous au{" "}
                <a href="tel:+2290191134672">+229 01 91 13 46 72</a>.
              </p>
            </section>
          </article>
          <aside className="guide-aside">
            <FileText size={27} />
            <h3>Votre terrain n’est pas un cas général.</h3>
            <p>Pour un prix, une profondeur ou une disponibilité, échangez avec notre équipe.</p>
            <a
              className="button whatsapp"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Parler à notre équipe
              <ArrowRight size={16} />
            </a>
            <div>
              <ShieldCheck size={18} />
              Devis sans engagement
            </div>
            <div>
              <MapPin size={18} />
              Calavi & environs
            </div>
            <nav aria-label="Sommaire du guide">
              <a href="#reponse">L’essentiel</a>
              <a href="#budget">Le budget</a>
              <a href="#questions">Vos questions</a>
              <a href="#devis-guide">Préparer le devis</a>
              <a href="#sources">Sources & transparence</a>
            </nav>
          </aside>
        </div>
      </main>
      <footer>
        <div className="container footer-bottom">
          <span>© 2026 Calavi Forage Pro</span>
          <Link to="/">Accueil</Link>
          <a href="tel:+2290191134672">+229 01 91 13 46 72</a>
        </div>
      </footer>
    </>
  );
}
