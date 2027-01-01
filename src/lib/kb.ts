import kbIndexData from "@/data/kb_search_index.json";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  SupportedLocale,
  buildLocalizedPath,
  detectLocaleFromAcceptLanguage,
  isSupportedLocale,
  normalizeLocale,
  stripLocalePrefix,
} from "@/lib/locale";

export {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  buildLocalizedPath,
  detectLocaleFromAcceptLanguage,
  isSupportedLocale,
  normalizeLocale,
  stripLocalePrefix,
};
export type { SupportedLocale };

export interface DocScreenshot {
  id: string;
  sectionId: string;
  sectionTitle: string;
  alt: string;
  src: string;
}

export interface DocSection {
  id: string;
  heading: string;
  content: string;
  screenshots: DocScreenshot[];
}

export interface DocArticleSummary {
  id: string;
  slug: string;
  rawFileSlug: string;
  url: string;
  title: string;
  sidebarLabel: string;
  position: number;
  screenshotCount: number;
}

export interface DocCategory {
  id: string;
  label: string;
  position: number;
  articles: DocArticleSummary[];
}

export interface DocArticle {
  id: string;
  locale: SupportedLocale;
  categoryId: string | null;
  categoryLabel: string;
  categoryPosition: number;
  slug: string;
  rawFileSlug: string;
  routeSegments: string[];
  url: string;
  title: string;
  sidebarLabel: string;
  position: number;
  body: string;
  plainText: string;
  sections: DocSection[];
  screenshots: DocScreenshot[];
}

export interface FaqPair {
  id: string;
  question: string;
  answerMarkdown: string;
  plainText: string;
  linkedUrls: string[];
}

export interface Bm25Stats {
  avgDocLength: number;
  docCount: number;
  idf: Record<string, number>;
}

export interface LocaleBundle {
  categories: DocCategory[];
  rootArticles: DocArticleSummary[];
  articles: DocArticle[];
  faqPairs?: FaqPair[];
  bm25?: Bm25Stats;
}

const rawIndex = kbIndexData as unknown as {
  generatedAt: string;
  locales: Record<SupportedLocale, LocaleBundle>;
};

export function getLocaleBundle(locale: SupportedLocale): LocaleBundle {
  return rawIndex.locales[locale] || rawIndex.locales.en;
}

function cleanSlugSegment(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/\.mdx?$/i, "")
    .replace(/^\d+_/, "");
}

export function findDocBySlug(
  localeInput: string | undefined,
  slugSegments: string[]
): DocArticle | null {
  const locale = normalizeLocale(localeInput);
  const bundle = getLocaleBundle(locale);
  if (!slugSegments || slugSegments.length === 0) {
    return bundle.articles[0] || null;
  }

  const normalizedSegments = slugSegments.map(cleanSlugSegment);

  // 1. Exact or numeric-stripped match on routeSegments
  for (const article of bundle.articles) {
    if (article.routeSegments.length === normalizedSegments.length) {
      const matchesAll = article.routeSegments.every(
        (seg, idx) => seg.toLowerCase() === normalizedSegments[idx].toLowerCase()
      );
      if (matchesAll) return article;
    }
  }

  // 2. Fallback: match by categoryId alone (redirect to first article in category)
  if (normalizedSegments.length === 1) {
    const cat = bundle.categories.find(
      (c) => c.id.toLowerCase() === normalizedSegments[0].toLowerCase()
    );
    if (cat && cat.articles.length > 0) {
      const firstId = cat.articles[0].id;
      return bundle.articles.find((a) => a.id === firstId) || null;
    }
  }

  // 3. Fallback: match by slug name anywhere in the locale
  const targetLeaf = normalizedSegments[normalizedSegments.length - 1].toLowerCase();
  const byLeaf = bundle.articles.find(
    (a) =>
      a.slug.toLowerCase() === targetLeaf ||
      a.rawFileSlug.toLowerCase() === targetLeaf
  );
  if (byLeaf) return byLeaf;

  return null;
}

export function getPrevNextArticles(
  localeInput: string | undefined,
  currentArticleId: string
): { prev: DocArticleSummary | null; next: DocArticleSummary | null } {
  const locale = normalizeLocale(localeInput);
  const bundle = getLocaleBundle(locale);
  const ordered: DocArticleSummary[] = [];

  for (const cat of bundle.categories) {
    for (const art of cat.articles) {
      ordered.push(art);
    }
  }
  for (const rootArt of bundle.rootArticles) {
    ordered.push(rootArt);
  }

  const idx = ordered.findIndex((a) => a.id === currentArticleId);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}

export interface UILocaleStrings {
  hubBadge: string;
  hubTitle: string;
  hubSubtitle: string;
  askPlaceholder: string;
  askButton: string;
  browseArchiveCta: string;
  readFullFaqCta: string;
  starterPills: string[];
  categoriesHeading: string;
  categoriesSubtitle: string;
  articlesCountLabel: string;
  screensCountLabel: string;
  searchAskButton: string;
  interactivePhoneTitle: string;
  interactivePhoneSubtitle: string;
  noScreensNote: string;
  viewScreenMobile: string;
  MarketingSiteLink: string;
  FounderBlogLink: string;
  BootstrappersLink: string;
  getAppFreeCta: string;
  privacyCaption: string;
}

export const UI_STRINGS: Record<SupportedLocale, UILocaleStrings> = {
  en: {
    hubBadge: "BANDMATH KNOWLEDGE BASE & AI SUPPORT HUB",
    hubTitle: "Ask BandMath Anything.",
    hubSubtitle:
      "Instant answers grounded in our official touring guides, Closing Room deal sheets, Stripe Tap to Pay setup, and multi-member ledger math.",
    askPlaceholder:
      "Ask about Closing Room, QR terminals, or merch...",
    askButton: "SEARCH GUIDES",
    browseArchiveCta: "Browse the Knowledge Base Archive →",
    readFullFaqCta: "Read Full FAQ",
    starterPills: [
      "How does the Multi-Band Closing Room settle door tickets & shared expenses?",
      "How do I pair a QR Door Terminal and log a Shift Cash Drop?",
      "How does Automated Debt Settlement minimize band transfers?",
      "How do Venues, Tour Managers, and Bands claim online ticketing?",
    ],
    categoriesHeading: "BROWSE BY WORKFLOW CATEGORY",
    categoriesSubtitle:
      "Every guide includes our Sticky Right-Rail Phone Viewer that automatically crossfades app screens as you scroll.",
    articlesCountLabel: "guides",
    screensCountLabel: "interactive screens",
    searchAskButton: "Search / ✨ Ask AI",
    interactivePhoneTitle: "LIVE STEP VIEWER",
    interactivePhoneSubtitle: "Scroll the guide or click a step below to inspect the app screen.",
    noScreensNote: "Conceptual & policy guide — select any workflow step on the left to jump sections.",
    viewScreenMobile: "📱 View Screen",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Founder's Blog",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "Get BandMath Free",
    privacyCaption:
      "AI assistant · Questions are logged anonymously to improve answers—please avoid sharing sensitive personal info.",
  },
  fr: {
    hubBadge: "BASE DE CONNAISSANCES & SUPPORT IA BANDMATH",
    hubTitle: "Posez votre question à BandMath.",
    hubSubtitle:
      "Réponses instantanées basées sur nos guides officiels : Clôture multi-groupes, terminaux QR, Tap to Pay et grand livre.",
    askPlaceholder:
      "Demandez comment clôturer un concert multi-groupes, jumeler un terminal QR ou partager des frais...",
    askButton: "RECHERCHER",
    browseArchiveCta: "Parcourir les guides complets →",
    readFullFaqCta: "Lire la FAQ complète",
    starterPills: [
      "Comment fonctionne la Salle de Clôture multi-groupes ?",
      "Comment jumeler un terminal de billetterie QR et enregistrer un dépôt d'espèces ?",
      "Comment le règlement automatisé des dettes réduit-il les virements ?",
      "Comment réclamer la billetterie en ligne d'un concert ?",
    ],
    categoriesHeading: "PARCOURIR PAR CATÉGORIE",
    categoriesSubtitle:
      "Chaque guide inclut notre lecteur mobile interactif fixé à droite qui affiche automatiquement les écrans de l'application au fil du défilement.",
    articlesCountLabel: "guides",
    screensCountLabel: "écrans interactifs",
    searchAskButton: "Rechercher / ✨ IA",
    interactivePhoneTitle: "APERÇU INTERACTIF",
    interactivePhoneSubtitle: "Faites défiler le guide ou cliquez sur une étape pour inspecter l'écran.",
    noScreensNote: "Guide conceptuel — cliquez sur une section pour naviguer.",
    viewScreenMobile: "📱 Voir l'écran",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Blog du Fondateur",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "Obtenir BandMath gratuitement",
    privacyCaption:
      "Assistant IA · Questions enregistrées anonymement pour améliorer les réponses—évitez les données personnelles sensibles.",
  },
  de: {
    hubBadge: "BANDMATH WISSENSDATENBANK & KI-SUPPORT",
    hubTitle: "Frag BandMath alles.",
    hubSubtitle:
      "Sofortige Antworten aus unseren offiziellen Tour-Guides: Closing Room, QR-Terminals, Tap to Pay und Band-Buchhaltung.",
    askPlaceholder:
      "Frag nach Multi-Band-Abrechnungen, QR-Terminals, Bouncer-Modus oder Tankkosten-Splits...",
    askButton: "SUCHEN",
    browseArchiveCta: "Zum kompletten Handbuch-Archiv →",
    readFullFaqCta: "Vollständige FAQ lesen",
    starterPills: [
      "Wie rechnet der Multi-Band Closing Room Abendkasse und Gagen ab?",
      "Wie kopple ich ein QR-Kassenterminal und buche einen Cash Drop?",
      "Wie minimiert der automatische Schuldenausgleich Überweisungen?",
      "Wie beanspruchen Bands oder Venues das Online-Ticketing?",
    ],
    categoriesHeading: "NACH KATEGORIE DURCHSUCHEN",
    categoriesSubtitle:
      "Jeder Guide enthält unseren fixierten Smartphone-Viewer rechts, der beim Scrollen automatisch die passenden App-Screens einblendet.",
    articlesCountLabel: "Guides",
    screensCountLabel: "Screens",
    searchAskButton: "Suche / ✨ KI fragen",
    interactivePhoneTitle: "INTERAKTIVER SCREEN-VIEWER",
    interactivePhoneSubtitle: "Scrolle durch den Guide oder wähle einen Schritt aus.",
    noScreensNote: "Konzept- & Richtlinien-Guide.",
    viewScreenMobile: "📱 Screen ansehen",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Gründer-Blog",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "BandMath kostenlos holen",
    privacyCaption:
      "KI-Assistent · Fragen werden anonym protokolliert, um Antworten zu verbessern – bitte keine sensiblen persönlichen Daten eingeben.",
  },
  es: {
    hubBadge: "BASE DE CONOCIMIENTOS Y SOPORTE IA DE BANDMATH",
    hubTitle: "Pregúntale lo que quieras a BandMath.",
    hubSubtitle:
      "Respuestas instantáneas basadas en nuestras guías oficiales: Sala de Cierre, terminales QR, Tap to Pay y contabilidad de gira.",
    askPlaceholder:
      "Pregunta cómo liquidar un concierto multibanda, vincular un terminal QR o dividir gastos...",
    askButton: "BUSCAR",
    browseArchiveCta: "Explorar el archivo de guías →",
    readFullFaqCta: "Leer las FAQ completas",
    starterPills: [
      "¿Cómo liquida entradas y gastos la Sala de Cierre multibanda?",
      "¿Cómo vinculo un terminal QR de taquilla y registro un retiro de efectivo?",
      "¿Cómo funciona la liquidación automática de deudas?",
      "¿Cómo reclaman las bandas o salas la venta de entradas online?",
    ],
    categoriesHeading: "EXPLORAR POR CATEGORÍA",
    categoriesSubtitle:
      "Cada guía incluye nuestro visor móvil interactivo fijo a la derecha que cambia automáticamente las pantallas de la app mientras haces scroll.",
    articlesCountLabel: "guías",
    screensCountLabel: "pantallas",
    searchAskButton: "Buscar / ✨ IA",
    interactivePhoneTitle: "VISOR DE PANTALLA EN VIVO",
    interactivePhoneSubtitle: "Desplázate por la guía o haz clic en un paso para ver la pantalla.",
    noScreensNote: "Guía conceptual — selecciona cualquier paso para saltar de sección.",
    viewScreenMobile: "📱 Ver pantalla",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Blog del Fundador",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "Obtén BandMath gratis",
    privacyCaption:
      "Asistente IA · Las preguntas se registran de forma anónima para mejorar las respuestas; evite compartir datos personales sensibles.",
  },
  pl: {
    hubBadge: "BAZA WIEDZY I WSPARCIE AI BANDMATH",
    hubTitle: "Zapytaj BandMath o cokolwiek.",
    hubSubtitle:
      "Natychmiastowe odpowiedzi na podstawie oficjalnych przewodników: Pokój Rozliczeń, terminale QR, Tap to Pay i księgowość w trasie.",
    askPlaceholder:
      "Zapytaj jak rozliczyć koncert wielu zespołów, sparować terminal QR lub podzielić koszty paliwa...",
    askButton: "SZUKAJ",
    browseArchiveCta: "Przeglądaj archiwum poradników →",
    readFullFaqCta: "Przeczytaj pełne FAQ",
    starterPills: [
      "Jak Pokój Rozliczeń rozlicza bilety na bramce i wspólne koszty?",
      "Jak sparować terminal QR na bramce i zarejestrować zrzut gotówki?",
      "Jak automatyczne rozliczanie długów minimalizuje przelewy?",
      "Jak zespoły i kluby przejmują sprzedaż biletów online?",
    ],
    categoriesHeading: "PRZEGLĄDAJ WEDŁUG KATEGORII",
    categoriesSubtitle:
      "Każdy poradnik zawiera przypięty po prawej stronie interaktywny podgląd telefonu, który automatycznie przełącza ekrany aplikacji podczas przewijania.",
    articlesCountLabel: "poradników",
    screensCountLabel: "ekranów",
    searchAskButton: "Szukaj / ✨ Zapytaj AI",
    interactivePhoneTitle: "PODGLĄD EKRANU NA ŻYWO",
    interactivePhoneSubtitle: "Przewijaj poradnik lub kliknij krok poniżej, aby zobaczyć ekran aplikacji.",
    noScreensNote: "Przewodnik koncepcyjny.",
    viewScreenMobile: "📱 Zobacz ekran",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Blog Założyciela",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "Pobierz BandMath za darmo",
    privacyCaption:
      "Asystent AI · Pytania są zapisywane anonimowo w celu ulepszania odpowiedzi — prosimy nie podawać wrażliwych danych osobowych.",
  },
  it: {
    hubBadge: "BASE DI CONOSCENZA E SUPPORTO IA BANDMATH",
    hubTitle: "Chiedi qualsiasi cosa a BandMath.",
    hubSubtitle:
      "Risposte istantanee basate sulle nostre guide ufficiali: Sala di Chiusura, terminali QR, Tap to Pay e contabilità in tour.",
    askPlaceholder:
      "Chiedi della Sala di Chiusura, terminali QR o merch...",
    askButton: "CERCA NELLE GUIDE",
    browseArchiveCta: "Sfoglia l'archivio delle guide →",
    readFullFaqCta: "Leggi tutte le FAQ",
    starterPills: [
      "Come funziona la Sala di Chiusura multi-band per biglietti e spese condivise?",
      "Come abbino un terminale QR all'ingresso e registro un deposito di contanti?",
      "In che modo il saldo automatico dei debiti riduce i bonifici tra membri?",
      "Come fanno locali, tour manager e band a gestire la biglietteria online?",
    ],
    categoriesHeading: "SFOGLIA PER CATEGORIA",
    categoriesSubtitle:
      "Ogni guida include il nostro visualizzatore mobile interattivo fissato a destra che cambia automaticamente le schermate dell'app mentre scorri.",
    articlesCountLabel: "guide",
    screensCountLabel: "schermate interattive",
    searchAskButton: "Cerca / ✨ Chiedi all'IA",
    interactivePhoneTitle: "ANTEPRIMA INTERATTIVA",
    interactivePhoneSubtitle: "Scorri la guida o clicca un passaggio qui sotto per vedere la schermata.",
    noScreensNote: "Guida concettuale — seleziona qualsiasi passaggio a sinistra per saltare alle sezioni.",
    viewScreenMobile: "📱 Vedi schermata",
    MarketingSiteLink: "itsbandmath.com",
    FounderBlogLink: "Blog del Fondatore",
    BootstrappersLink: "Bootstrapper's Club",
    getAppFreeCta: "Ottieni BandMath gratis",
    privacyCaption:
      "Assistente IA · Le domande vengono registrate in forma anonima per migliorare le risposte—evita di condividere dati personali sensibili.",
  },
};
