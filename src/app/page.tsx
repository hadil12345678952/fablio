import Link from "next/link";
import { MENTION_NIVEAUX } from "@/lib/niveaux";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpDown,
  Ban,
  BookOpenText,
  Check,
  ShieldCheck,
  Clapperboard,
  Clock,
  FileDown,
  GraduationCap,
  Link2,
  ListChecks,
  Lock,
  PenLine,
  Printer,
  PuzzleIcon,
  Rabbit,
  TextCursorInput,
  Ticket,
  ToggleLeft,
  Users,
  Volume2,
} from "lucide-react";
import { lireSession } from "@/lib/auth";

/**
 * Les huit formats réellement implémentés dans le moteur
 * (`src/lib/exercices.ts`) — pas une liste décorative.
 */
const formats = [
  { nom: "Choix multiple", icone: ListChecks },
  { nom: "Vrai / Faux", icone: ToggleLeft },
  { nom: "Texte à trous", icone: TextCursorInput },
  { nom: "Remise en ordre", icone: ArrowUpDown },
  { nom: "Association", icone: Link2 },
  { nom: "Question ouverte", icone: PenLine },
  { nom: "Vidéo interactive", icone: Clapperboard },
  { nom: "Activité H5P", icone: PuzzleIcon },
];

/** Ce que le tableau de bord affiche, tel quel (src/app/enseignant/page.tsx). */
const cartesSuivi = [
  { label: "Élèves inscrits", icone: Users, style: "bg-sarcelle/12 text-sarcelle" },
  { label: "Fables créées", icone: BookOpenText, style: "bg-corail/12 text-corail" },
  { label: "Exercices", icone: ListChecks, style: "bg-lilas/12 text-lilas" },
  { label: "Tentatives", icone: Clock, style: "bg-ambre/15 text-ambre-fonce" },
];

export default async function PageAccueil() {
  const session = await lireSession();
  const lienTableau =
    session?.type === "enseignant" ? "/enseignant" : session?.type === "eleve" ? "/eleve" : null;

  return (
    <div className="min-h-dvh overflow-x-clip">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
      >
        Aller au contenu
      </a>

      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 border-b-2 border-encre/8 bg-papier/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-2xl bg-rose text-white shadow-carte">
              <BookOpenText className="size-5" strokeWidth={2.4} />
            </span>
            <span className="font-titre text-2xl font-bold tracking-tight">Fablio</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-bold text-encre-doux lg:flex">
            <a href="#enseignant" className="transition-colors hover:text-rose">
              Côté enseignant
            </a>
            <a href="#eleve" className="transition-colors hover:text-rose">
              Côté élève
            </a>
            <a href="#suivi" className="transition-colors hover:text-rose">
              Suivi
            </a>
            <a href="#confiance" className="transition-colors hover:text-rose">
              Confidentialité
            </a>
          </nav>
          <div className="flex items-center gap-2.5">
            {lienTableau ? (
              <Link href={lienTableau} className="btn-primaire">
                Mon espace <ArrowRight className="size-4" />
              </Link>
            ) : (
              <>
                <Link href="/connexion" className="btn-fantome hidden sm:inline-flex">
                  Se connecter
                </Link>
                <Link href="/inscription?role=enseignant" className="btn-primaire">
                  Créer un compte
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      <main id="contenu">
        <section className="bg-arc-enfant">
          <div className="bg-points">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20 lg:pb-24">
              <div>
                <p className="etiquette text-rose">Cycle 3 · {MENTION_NIVEAUX}</p>
                <h1 className="font-titre mt-4 text-4xl leading-[1.06] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
                  Chaque fable devient{" "}
                  <span className="relative inline-block text-rose">
                    une leçon complète
                    <svg
                      viewBox="0 0 260 12"
                      className="absolute -bottom-1.5 left-0 w-full text-menthe"
                      aria-hidden
                    >
                      <path
                        d="M4 8 C 52 2, 104 11, 148 6 S 226 2, 256 7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  {"."}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed font-semibold text-encre-doux">
                  Le texte, la lecture audio, la vidéo et les exercices de compréhension
                  tiennent dans un seul parcours. L&apos;élève avance à son rythme&nbsp;; vous
                  savez où il en est, question par question.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/inscription?role=enseignant" className="btn-primaire px-6 py-3 text-base">
                    <GraduationCap className="size-5" /> Créer mon espace enseignant
                  </Link>
                  <Link href="/connexion" className="btn-ligne px-6 py-3 text-base">
                    Se connecter
                  </Link>
                </div>

                <p className="mt-6 max-w-lg text-sm leading-relaxed font-semibold text-encre/55">
                  L&apos;accès est gratuit et sans publicité. Les élèves rejoignent la classe
                  avec un code&nbsp;: pas d&apos;adresse e-mail à demander aux familles, rien
                  à installer sur les tablettes de l&apos;école.
                </p>
              </div>

              {/* Aperçu fidèle de l'interface de lecture (contenu réel de la fable) */}
              <figure className="relative">
                <div className="carte overflow-hidden">
                  <div className="flex items-center gap-2.5 border-b-2 border-encre/8 bg-papier px-5 py-3.5">
                    <span className="grid size-7 place-items-center rounded-lg bg-rose text-white">
                      <BookOpenText className="size-4" strokeWidth={2.4} />
                    </span>
                    <p className="font-titre truncate text-sm font-bold">
                      La Cigale et la Fourmi
                    </p>
                    <span className="badge ml-auto bg-menthe/15 text-menthe-fonce">
                      <Rabbit className="size-3.5" /> Facile
                    </span>
                  </div>

                  <Image
                    src="/images/fables/cigale-fourmi.jpg"
                    alt="Illustration de la fable : la Cigale et la Fourmi"
                    width={1000}
                    height={545}
                    priority
                    className="h-36 w-full object-cover sm:h-44"
                  />

                  <div className="px-5 py-5">
                    <p className="font-lecture text-[15px] leading-[1.75] text-encre">
                      La <strong className="font-bold">Cigale</strong>, étourdie, avait chanté
                      tout l&apos;été. Voici les froids venus&nbsp;: elle se trouva sans
                      provision.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-azur px-4 py-2 text-sm font-bold text-white">
                        <Volume2 className="size-4" /> Écouter la fable
                      </span>
                      <span className="text-xs font-bold text-encre/45">Vitesse × 1</span>
                    </div>
                  </div>

                  <div className="border-t-2 border-encre/8 bg-papier-fonce/45 px-5 py-5">
                    <div className="flex items-center gap-2">
                      <span className="badge border-2 border-encre/10 bg-white text-encre-doux">
                        <ListChecks className="size-3.5" /> Choix multiple
                      </span>
                      <span className="text-xs font-bold text-encre/45">10 points</span>
                      <span className="font-titre ml-auto text-xs font-bold text-encre-doux">
                        Exercice 2 sur 8
                      </span>
                    </div>
                    <p className="mt-3.5 font-bold">
                      Que faisait la Cigale pendant tout l&apos;été&nbsp;?
                    </p>
                    <ul className="mt-3 space-y-2 text-sm">
                      <li className="flex items-center gap-2.5 rounded-2xl border-2 border-menthe bg-white px-4 py-2.5 font-bold">
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-menthe text-white">
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        Elle chantait
                      </li>
                      <li className="rounded-2xl border-2 border-encre/10 bg-white px-4 py-2.5 font-semibold text-encre-doux">
                        Elle stockait du blé
                      </li>
                    </ul>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-encre/10">
                      <div className="h-full w-1/4 rounded-full bg-menthe" />
                    </div>
                  </div>
                </div>
                <figcaption className="mt-3 text-center text-xs font-bold text-encre/45">
                  La page de lecture d&apos;une fable, telle que l&apos;élève la voit.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        <section className="border-y-2 border-encre/8 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="font-titre text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Deux espaces, un cours de lecture
              </h2>
              <p className="mt-3 text-lg font-semibold text-encre-doux">
                Fablio ne remplace pas votre manuel&nbsp;: il garde ensemble le texte, les
                exercices et les réponses de la classe, pour que la séance continue après le
                cahier.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Enseignant */}
              <div id="enseignant" className="scroll-mt-24 rounded-3xl border-2 border-encre/10 bg-papier p-7 lg:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-rose px-3.5 py-1.5 text-xs font-extrabold text-white uppercase">
                  <GraduationCap className="size-4" /> Enseignant
                </span>
                <h3 className="font-titre mt-5 text-2xl font-bold">Vous composez la leçon</h3>
                <p className="mt-2.5 leading-relaxed font-semibold text-encre-doux">
                  Partez du texte de La Fontaine ou du vôtre, ajoutez l&apos;illustration, la
                  lecture audio et la vidéo, puis placez les exercices dans l&apos;ordre qui vous
                  convient.
                </p>
                <ul className="mt-6 space-y-3.5 text-[15px] font-semibold">
                  {[
                    "Éditeur par blocs : texte, image, vidéo, exercice, morale — l'aperçu est immédiat.",
                    "Illustrations et vidéos se joignent par un simple lien : Google Drive, Dropbox, YouTube ou un fichier MP4.",
                    "Publication par classe : vous choisissez qui voit quelle fable.",
                  ].map((ligne) => (
                    <li key={ligne} className="flex gap-3">
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-rose/15 text-rose">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-encre">{ligne}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/inscription?role=enseignant"
                  className="btn-primaire mt-7"
                >
                  Créer mon espace <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* Élève */}
              <div id="eleve" className="scroll-mt-24 rounded-3xl border-2 border-encre/10 bg-papier p-7 lg:p-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-azur px-3.5 py-1.5 text-xs font-extrabold text-white uppercase">
                  <Ticket className="size-4" /> Élève
                </span>
                <h3 className="font-titre mt-5 text-2xl font-bold">Il lit, il écoute, il répond</h3>
                <p className="mt-2.5 leading-relaxed font-semibold text-encre-doux">
                  L&apos;élève ouvre la liste des fables publiées par son enseignant. Il lit, se
                  fait lire le texte, regarde la vidéo s&apos;il y en a une, puis enchaîne les
                  exercices.
                </p>
                <ul className="mt-6 space-y-3.5 text-[15px] font-semibold">
                  {[
                    "Un code de classe suffit pour entrer ; l'enfant choisit son pseudo.",
                    "Le corrigé tombe dès la réponse, avec un retour écrit — sauf ce que vous choisissez de corriger vous-même.",
                    "Le parcours reprend à l'endroit où l'élève s'était arrêté.",
                  ].map((ligne) => (
                    <li key={ligne} className="flex gap-3">
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-azur/15 text-azur-fonce">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-encre">{ligne}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/connexion" className="btn-ligne mt-7">
                  Se connecter <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <h2 className="font-titre text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Huit formats, une seule façon d&apos;étudier
              </h2>
              <p className="mt-4 leading-relaxed font-semibold text-encre-doux">
                L&apos;élève n&apos;a pas huit modes d&apos;emploi à apprendre&nbsp;: il répond,
                et l&apos;exercice suivant arrive. Vous gardez la main sur la consigne, les
                points, le retour après réponse et le nombre de tentatives autorisées.
              </p>
              <p className="mt-4 rounded-2xl border-2 border-encre/10 bg-white px-4 py-3 text-sm leading-relaxed font-semibold text-encre-doux">
                La question ouverte et l&apos;activité H5P peuvent se corriger avec vous&nbsp;:
                selon le réglage, la note attend votre validation dans une file de correction.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {formats.map((format) => (
                <li
                  key={format.nom}
                  className="flex items-center gap-3 rounded-2xl border-2 border-encre/10 bg-white px-4 py-3.5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-papier-fonce text-encre-doux">
                    <format.icone className="size-4.5" />
                  </span>
                  <span className="font-titre text-[15px] font-bold">{format.nom}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        <section
          id="suivi"
          className="scroll-mt-24 border-y-2 border-encre/8 bg-papier-fonce/40"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
            <div>
              <p className="etiquette text-rose">Suivi de la classe</p>
              <h2 className="font-titre mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Où en est chaque élève, sans qu&apos;il ait à le dire
              </h2>
              <ul className="mt-8 space-y-6">
                {[
                  {
                    icone: Users,
                    style: "bg-rose/12 text-rose",
                    titre: "Une fiche par élève",
                    texte: "Score moyen, tentatives, temps passé, fables terminées, dernière activité.",
                  },
                  {
                    icone: ListChecks,
                    style: "bg-menthe/12 text-menthe-fonce",
                    titre: "Une fiche par exercice",
                    texte: "Qui a réussi, quelle erreur revient, quels mots ont manqué — de quoi reprendre en classe au bon endroit.",
                  },
                  {
                    icone: PenLine,
                    style: "bg-ambre/18 text-ambre-fonce",
                    titre: "Une file de correction",
                    texte: "Les réponses que la machine ne note pas s'y rangent, élève par élève, avec le texte de l'enfant sous les yeux.",
                  },
                  {
                    icone: FileDown,
                    style: "bg-azur/12 text-azur",
                    titre: "Vos documents",
                    texte: "Toutes les réponses en CSV pour le tableur, et la page de statistiques telle quelle à imprimer pour le conseil de classe.",
                  },
                ].map((point) => (
                  <li key={point.titre} className="flex gap-4">
                    <span className={`mt-0.5 grid size-11 shrink-0 place-items-center rounded-2xl ${point.style}`}>
                      <point.icone className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-titre text-lg font-bold">{point.titre}</h3>
                      <p className="mt-0.5 leading-relaxed font-semibold text-encre-doux">
                        {point.texte}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Aperçu du tableau de bord (mêmes intitulés que l'espace enseignant) */}
            <figure className="lg:pl-6">
              <div className="carte overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b-2 border-encre/8 bg-white px-6 py-4">
                  <div>
                    <p className="etiquette text-corail">Tableau de bord</p>
                    <p className="font-titre mt-0.5 text-lg font-bold">Bonjour, Amina</p>
                  </div>
                  <span className="badge border-2 border-encre/10 bg-papier text-encre-doux">
                    3EA
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 px-6 py-6">
                  {cartesSuivi.map((carte) => (
                    <div key={carte.label} className="rounded-2xl border-2 border-encre/8 bg-papier px-4 py-3.5">
                      <span className={`grid size-8 place-items-center rounded-xl ${carte.style}`}>
                        <carte.icone className="size-4" />
                      </span>
                      <p className="mt-2.5 text-[11px] font-extrabold tracking-wide text-encre/50 uppercase">
                        {carte.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-encre/8 px-6 py-5">
                  <p className="font-titre text-sm font-bold">Réussite par fable</p>
                  <div className="mt-3 space-y-2.5">
                    {[
                      ["La Cigale et la Fourmi", "bg-menthe", "w-4/5"],
                      ["Le Corbeau et le Renard", "bg-azur", "w-3/5"],
                      ["Le Lièvre et la Tortue", "bg-ambre", "w-2/5"],
                    ].map(([titre, couleur, largeur]) => (
                      <div key={titre as string} className="flex items-center gap-3">
                        <span className="w-40 truncate text-xs font-bold text-encre-doux">
                          {titre}
                        </span>
                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-encre/8">
                          <span className={`block h-full rounded-full ${couleur} ${largeur}`} />
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-xs font-bold text-ambre-fonce">
                    <Printer className="size-4" /> À imprimer, ou à exporter en CSV
                  </p>
                </div>
              </div>
              <figcaption className="mt-3 text-center text-xs font-bold text-encre/45">
                Les mêmes intitulés que dans l&apos;espace enseignant.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        <section id="confiance" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="etiquette text-rose">Confidentialité</p>
            <h2 className="font-titre mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Pensé pour une classe, pas pour un marché
            </h2>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              {
                icone: Ticket,
                titre: "Pas d'adresse e-mail pour l'élève",
                texte: "Un pseudo, le code de la classe, un code secret. Rien à demander aux familles, rien à collecter.",
              },
              {
                icone: ShieldCheck,
                titre: "Les classes restent séparées",
                texte: "Chaque enseignant ne voit que ses fables et ses élèves. Un élève ne voit que ce que son enseignant a publié, pour sa classe.",
              },
              {
                icone: Lock,
                titre: "Comptes protégés",
                texte: "Mots de passe hachés, session en cookie inaccessible aux scripts, connexions ratées bloquées temporairement.",
              },
              {
                icone: Ban,
                titre: "Ni publicité, ni traceur",
                texte: "Aucun cookie de suivi, aucun réseau social, aucune réponse d'élève transmise à un service extérieur.",
              },
            ].map((point) => (
              <div key={point.titre} className="flex gap-4">
                <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-2xl bg-encre/6 text-encre">
                  <point.icone className="size-5" />
                </span>
                <div>
                  <h3 className="font-titre text-lg font-bold">{point.titre}</h3>
                  <p className="mt-1 leading-relaxed font-semibold text-encre-doux">
                    {point.texte}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        <section className="mx-5 mb-16">
          <div className="bg-points-clair mx-auto max-w-6xl rounded-[2.5rem] bg-encre px-8 py-14 text-center text-papier sm:px-16">
            <h2 className="font-titre mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Ouvrez votre classe à Fablio
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed font-semibold text-papier/75">
              Créez l&apos;espace, générez le code de la classe, publiez votre première fable.
              Vos élèves peuvent s&apos;exercer dès la séance suivante.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/inscription?role=enseignant"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rose px-6 py-3 text-base font-bold text-white transition-colors hover:bg-rose-fonce"
              >
                <GraduationCap className="size-5" /> Créer mon espace enseignant
              </Link>
              <Link
                href="/connexion"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-papier/25 px-6 py-3 text-base font-bold text-papier/90 transition-colors hover:bg-white/10"
              >
                J&apos;ai déjà un compte
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------------ */}
      <footer className="border-t-2 border-encre/8 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-rose text-white">
              <BookOpenText className="size-4.5" strokeWidth={2.4} />
            </span>
            <div>
              <p className="font-titre text-lg font-bold">Fablio</p>
              <p className="text-xs font-bold text-encre/45">
                Lecture et compréhension des fables · cycle 3
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-bold text-encre-doux">
            <Link href="/connexion" className="transition-colors hover:text-rose">
              Se connecter
            </Link>
            <Link href="/inscription?role=enseignant" className="transition-colors hover:text-rose">
              Créer un compte enseignant
            </Link>
            <Link href="/inscription?role=eleve" className="transition-colors hover:text-rose">
              Rejoindre une classe
            </Link>
          </nav>
        </div>
        <p className="mx-auto mt-7 max-w-6xl px-5 text-center text-xs font-semibold text-encre/40 sm:text-left">
          Fablio est un projet éducatif sans but commercial, conçu dans le cadre d&apos;un
          master professionnel en technologies éducatives. Les données des classes ne sont ni
          revendues ni exploitées à des fins publicitaires.
        </p>
      </footer>
    </div>
  );
}
