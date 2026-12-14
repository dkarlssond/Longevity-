/**
 * Tillskott: vad Daniel ska ta, vad som är valfritt och vad han kan hoppa över.
 * Skrivet för en vegetarian som äter mejeri men inte ägg eller fisk, bor i Sverige och har en hjärtdiagnos.
 * Siffror kommer från studierna i sources.ts.
 */
import type { Evidence } from "./knowledge";

export type SupplementGroup =
  | "Ta varje dag"
  | "Fråga läkaren först"
  | "Valfritt"
  | "Via maten i stället"
  | "Bara efter blodprov";

export interface Supplement {
  id: string;
  name: string;
  group: SupplementGroup;
  /** Dos på en rad, t.ex. "50–100 µg per dag". */
  dose: string;
  /** När, på en rad. */
  when: string;
  /** Månader (1–12) då den tas. Saknas = hela året. */
  months?: number[];
  /** Kan väljas med "Jag tar den" och visas då i morgonens checklista. */
  selectable: boolean;
  short: string;
  why: string;
  evidence: Evidence[];
  /** Det man ska tänka på. Visas alltid, inte bara på begäran. */
  caution?: string;
  /** Vad man letar efter i butiken, eller vad man äter i stället. */
  practical: string;
}

export const supplementsIntro =
  "Tillskott fyller luckor. De ersätter inte sömn, mat och träning. För dig som vegetarian utan fisk finns två klara luckor: B12 och D-vitamin på vintern. Resten är valfritt eller ordnas bäst via maten.";

export const supplementsDoctorNote =
  "Berätta för läkaren vilka tillskott du tar. Blodprovet för B12, D-vitamin och järn (ferritin) finns redan i Min hälsokoll under Framsteg.";

export const supplementGroups: SupplementGroup[] = [
  "Ta varje dag",
  "Fråga läkaren först",
  "Valfritt",
  "Via maten i stället",
  "Bara efter blodprov",
];

/** Oktober–april. */
const WINTER = [10, 11, 12, 1, 2, 3, 4];

export const supplements: Supplement[] = [
  {
    id: "b12",
    name: "B12",
    group: "Ta varje dag",
    dose: "50–100 µg per dag",
    when: "Till frukosten",
    selectable: true,
    short: "Finns nästan bara i animalisk mat. Mejeri ger en del, men ofta inte tillräckligt.",
    why: "B12 behövs för nerverna och för att kroppen ska kunna bilda blod. En brist kommer smygande under flera år, och den går att förebygga helt med en tablett om dagen.",
    evidence: [
      {
        text: "689 brittiska män: vegetarianerna hade i snitt cirka en tredjedel lägre B12 i blodet än de som åt kött, och 7 av 100 hade brist.",
        strength: 2,
        sources: ["gilsing2010"],
      },
      {
        text: "En genomgång av 18 studier: vegetarianer får låga B12-nivåer oavsett ålder, land och typ av vegetarisk kost. Forskarna rekommenderar tillskott.",
        strength: 2,
        sources: ["pawlak2013"],
      },
      {
        text: "50–100 µg om dagen räcker för att förebygga brist.",
        strength: 2,
        sources: ["fernandes2024"],
      },
    ],
    practical: "En B12-tablett på 50–100 µg.",
  },
  {
    id: "d",
    name: "D-vitamin",
    group: "Ta varje dag",
    dose: "10–20 µg (400–800 IE) per dag",
    when: "Till frukosten, oktober–april",
    months: WINTER,
    selectable: true,
    short: "I Sverige räcker solen inte till på vintern, och fet fisk äter du inte.",
    why: "Huden bildar D-vitamin av solljus, men under vinterhalvåret står solen för lågt i Sverige. De flesta vuxna här får dessutom för lite D-vitamin via maten. På sommaren sköter solen det, eftersom du är ute mycket med hästarna och hundarna.",
    evidence: [
      {
        text: "Svenska blodgivare: i januari–mars hade 58 av 100 låga nivåer, jämfört med 11 av 100 i juli–september.",
        strength: 2,
        sources: ["klingberg2015"],
      },
      {
        text: "Bara 1 av 3 vuxna i Sverige fick i sig tillräckligt med D-vitamin via maten. På vintern hade 40 av 100 låga nivåer.",
        strength: 2,
        sources: ["nalsen2020"],
      },
      {
        text: "Ärligt: hos personer som redan har bra nivåer skyddade tillskott inte hjärtat och förlängde inte livet. Poängen är att fylla en lucka, inte att få extra skydd.",
        strength: 3,
        sources: ["zhang2019", "bouillon2023"],
      },
    ],
    caution: "Mer är inte bättre. Ta inte över 100 µg per dag utan att prata med läkaren.",
    practical: "D3 på 10–20 µg. Paus maj–september.",
  },
  {
    id: "omega3",
    name: "Omega-3 från alger",
    group: "Fråga läkaren först",
    dose: "250–500 mg EPA + DHA per dag",
    when: "Till en måltid",
    selectable: true,
    short: "Utan fisk får du nästan inget EPA och DHA. Men höga doser kan påverka hjärtrytmen.",
    why: "EPA och DHA är de omega-3-fetter som finns i fisk. Kroppen gör bara lite av växtvarianten ALA. Algolja innehåller samma fetter som fisken, eftersom fisken får dem från alger. Lagom dos kan skydda hjärtat lite, men stora doser ökar risken för en ojämn hjärtrytm. Med din hjärtdiagnos är det läkarens beslut.",
    evidence: [
      {
        text: "141 studier: vegetarianer fick i sig betydligt mindre EPA och DHA än de som åt kött och fisk.",
        strength: 2,
        sources: ["neufingerl2021"],
      },
      {
        text: "38 experiment med 149 000 personer: omega-3 minskade risken för hjärtinfarkt och hjärtdöd något, men ökade risken för förmaksflimmer, en ojämn hjärtrytm.",
        strength: 3,
        sources: ["khan2021"],
      },
      {
        text: "Risken för flimmer steg med dosen. I studierna fick cirka 4 av 100 flimmer med omega-3 och drygt 3 av 100 utan, och skillnaden var störst över 1 g per dag.",
        strength: 3,
        sources: ["gencer2021", "okeefe2024"],
      },
      {
        text: "Den största genomgången, 34 experiment: risken ökade bara vid höga doser, 1,5 g eller mer, hos personer med hög hjärtrisk.",
        strength: 3,
        sources: ["abuknesha2026"],
      },
    ],
    caution:
      "Fråga läkaren innan du börjar, särskilt om du tar blodförtunnande medicin. Håll dig till högst 500 mg om läkaren säger ja.",
    practical:
      "Algolja med EPA och DHA, högst 500 mg. Oavsett tillskott: rapsolja i matlagningen och en näve valnötter eller en matsked linfrö om dagen.",
  },
  {
    id: "kreatin",
    name: "Kreatin",
    group: "Valfritt",
    dose: "3–5 g kreatinmonohydrat per dag",
    when: "Varje dag, när som helst",
    selectable: true,
    short: "Vegetarianer har mindre kreatin i musklerna. Tillskott ger lite mer effekt av styrkepassen.",
    why: "Kreatin är musklernas snabba energireserv. Kroppen gör en del själv, och resten kommer från kött och fisk. Med mer kreatin orkar musklerna lite mer i varje set. Det fungerar bara tillsammans med styrketräning.",
    evidence: [
      {
        text: "63 experiment: styrketräning med kreatin gav tydligt större styrkeökning än styrketräning utan.",
        strength: 3,
        sources: ["wang2026"],
      },
      {
        text: "Cirka 1 kg mer fettfri vikt, alltså muskler och vatten, än med enbart styrketräning.",
        strength: 3,
        sources: ["desai2024"],
      },
      {
        text: "Hos vegetarianer ökade kreatinet i musklerna, ofta till högre nivåer än hos dem som äter kött.",
        strength: 2,
        sources: ["kaviani2020"],
      },
      {
        text: "Kroppsvikten ökade med knappt 1 kg, främst vatten och muskler.",
        strength: 3,
        sources: ["pashayee2024"],
      },
      {
        text: "Säkert för friska i doser upp till 20 g om dagen. Försiktighet vid njursjukdom.",
        strength: 2,
        sources: ["balestrino2019"],
      },
      {
        text: "Effekten på minne och tänkande är liten och osäker. Ta det inte för hjärnans skull.",
        strength: 3,
        sources: ["sandkuhler2023"],
      },
    ],
    caution:
      "Vågen kan visa cirka 1 kg mer de första veckorna. Det är vatten i musklerna, inte fett. Nämn det för läkaren, som alla tillskott.",
    practical: "Rent kreatinmonohydrat som pulver. Rör ut 3–5 g i vatten eller yoghurt.",
  },
  {
    id: "jod",
    name: "Jod",
    group: "Via maten i stället",
    dose: "Jodberikat salt",
    when: "När du lagar mat",
    selectable: false,
    short: "Vegetarianer får ofta för lite jod. Salt med jod löser det.",
    why: "Jod behövs för sköldkörteln. Fisk och mejeri är de största källorna. Mejeriet hjälper dig, men använd också salt med jod hemma. Havssalt och flingsalt saknar oftast jod.",
    evidence: [
      {
        text: "Vegetarianer och veganer får i sig mindre jod än andra, särskilt där saltet inte är berikat.",
        strength: 2,
        sources: ["eveleigh2023"],
      },
      {
        text: "I Norge hade vegetarianer lätt jodbrist.",
        strength: 2,
        sources: ["groufh2020"],
      },
      {
        text: "Både för lite och för mycket jod påverkar sköldkörteln. Alger och jodtabletter kan ge för mycket.",
        strength: 2,
        sources: ["croce2025"],
      },
    ],
    caution: "Ta inte jodtabletter eller algtillskott på egen hand.",
    practical: "Byt till salt där det står \"med jod\" på förpackningen.",
  },
  {
    id: "omega69",
    name: "Omega-6 och omega-9",
    group: "Via maten i stället",
    dose: "Inget tillskott",
    when: "–",
    selectable: false,
    short: "Du får redan tillräckligt från nötter, frön och matoljor.",
    why: "Omega-6 finns i nötter, frön och de flesta matoljor, så brist är ovanligt. Omega-9 kan kroppen göra själv, och det finns i oliv- och rapsolja. Kapslar med omega-3-6-9 är oftast gjorda på fiskolja, och det mesta i dem är fetter du redan får.",
    evidence: [
      {
        text: "Tillskott med omega-6 minskade inte risken för hjärt-kärlsjukdom.",
        strength: 3,
        sources: ["mazidi2021"],
      },
      {
        text: "Omega-6 från maten hänger ihop med lägre risk för hjärt-kärlsjukdom och typ 2-diabetes, och det finns inget stöd för att det ökar inflammation.",
        strength: 2,
        sources: ["maki2018"],
      },
    ],
    practical: "Nötter, frön och rapsolja. Hoppa över kapslar med omega-3-6-9.",
  },
  {
    id: "jarn",
    name: "Järn",
    group: "Bara efter blodprov",
    dose: "Inget tillskott utan påvisad brist",
    when: "–",
    selectable: false,
    short: "Vegetarianer har mindre järnförråd, men män får sällan brist. För mycket järn är inte heller bra.",
    why: "Järn från växter tas upp sämre än järn från kött, och kroppen anpassar sig delvis. Ta inte järn på chans. Blodprovet (ferritin) visar om du behöver det.",
    evidence: [
      {
        text: "Vegetariska män hade i snitt betydligt lägre järnförråd än män som åt kött. Höga järnförråd hänger å andra sidan ihop med typ 2-diabetes.",
        strength: 2,
        sources: ["haider2017"],
      },
      {
        text: "När inflammation och övervikt räknades bort var järnbrist inte vanligare hos vegetariska män.",
        strength: 2,
        sources: ["slywitch2021"],
      },
    ],
    practical: "Ät gärna något med C-vitamin till baljväxterna, till exempel paprika, broccoli eller citrus.",
  },
];

export function supplementById(id: string): Supplement | undefined {
  return supplements.find((s) => s.id === id);
}

/** De valda tillskotten som gäller en viss månad (1–12). Används för morgonens rad i checklistan. */
export function supplementsForMonth(selected: string[], month: number): Supplement[] {
  return supplements.filter(
    (s) => s.selectable && selected.includes(s.id) && (s.months === undefined || s.months.includes(month)),
  );
}

/** "Tillskott: B12, D-vitamin" */
export function supplementRowLabel(list: Supplement[]): string {
  return `Tillskott: ${list.map((s) => s.name).join(", ")}`;
}
