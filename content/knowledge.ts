/**
 * Kunskapsbanken: varför varje vana fungerar, vad forskningen visar och vad som händer om du låter bli.
 * Allt är skrivet för Daniel. Siffror kommer från studierna i sources.ts.
 * "ifNot" och "ifNotArray" visas bara när man själv öppnar dem, och aldrig i Lugnt läge.
 */
import type { SourceId } from "./sources";

export type PillarId =
  | "somn"
  | "koffein"
  | "socker"
  | "vikt"
  | "protein"
  | "fiber"
  | "styrka"
  | "steg"
  | "skelett"
  | "balans"
  | "rorlighet"
  | "foten"
  | "andning"
  | "kbt"
  | "socialt";

/** 3 = experiment, 2 = stora befolkningsstudier eller genetiska studier, 1 = svagt stöd. */
export type Strength = 1 | 2 | 3;

export const strengthInfo: Record<Strength, { label: string; text: string }> = {
  3: {
    label: "Starkt stöd",
    text: "Experiment där personer har lottats till olika grupper visar effekten direkt.",
  },
  2: {
    label: "Måttligt stöd",
    text: "Stora befolkningsstudier eller genetiska studier visar ett tydligt samband som har en rimlig förklaring. Det visar inte säkert orsak.",
  },
  1: {
    label: "Svagt stöd",
    text: "Få eller motstridiga studier. Se det som en fingervisning.",
  },
};

export interface Evidence {
  text: string;
  strength: Strength;
  sources: SourceId[];
}

export interface Horizon {
  when: "Dagar" | "Månader" | "År";
  text: string;
  sources: SourceId[];
}

/** Prickdiagram: varje grupp ritas som "of" prickar där "count" är ifyllda. */
export interface IconArray {
  title: string;
  of: number;
  groups: { label: string; count: number }[];
  caption: string;
  sources: SourceId[];
}

/** Schematisk nyttokurva. y går från 0 till 1 och visas utan siffror. */
export interface Curve {
  xLabel: string;
  points: [number, number][];
  zone?: { from: number; to: number; label: string };
  marker?: { x: number; label: string };
  note: string;
  sources: SourceId[];
}

export interface Pillar {
  id: PillarId;
  title: string;
  /** Namn på en ikon i lucide-react. */
  icon: string;
  group: "Sömn och energi" | "Mat och vikt" | "Träning och kropp" | "Lugn och människor";
  short: string;
  /** Mekanismen steg för steg. Ritas uppifrån och ner med pilar mellan. */
  chain: string[];
  evidence: Evidence[];
  dose: string;
  you: string;
  curve?: Curve;
  iconArray?: IconArray;
  /** Öppnas bara på begäran och visas aldrig i Lugnt läge. */
  ifNot: Horizon[];
  ifNotArray?: IconArray;
  reversible: string;
  related: PillarId[];
}

export const knowledgeIntro =
  "Här finns varför bakom varje vana i appen: vad som händer i kroppen, vad forskningen visar och hur lite som räcker. Studierna visar vad som händer i stora grupper. De säger inget säkert om just ditt liv.";

export const ifNotLabel = "Om du låter bli – och hur det vänds";
export const ifNotIntro =
  "Det här är vad som i snitt händer i stora grupper, inte en prognos för dig. Allt här går att påverka.";
export const ifNotCalmText = "Dolt i Lugnt läge. Stäng av Lugnt läge i Inställningar om du vill läsa.";
export const curveNote = "Schematisk kurva. Formen kommer från studierna, inte exakta värden.";

export const badDayText =
  "En dålig dag eller vecka spelar nästan ingen roll. Kroppen reagerar på snittet över veckor och månader: vikten på 7-dagarssnitt, styrkan över månader och skelettet över år. Den som pausar styrketräningen i flera veckor får snabbt tillbaka det som tappats.";
export const badDaySources: SourceId[] = ["halonen2024", "blocquiaux2020"];

export const relativeVsAbsolute =
  "Många studier anger relativ risk, till exempel \"20 % högre risk\". Det betyder 20 % mer av en siffra som ofta redan är liten. Om 5 av 100 i en grupp får en sjukdom på 10 år, blir 20 % högre risk 6 av 100. Därför visar appen helst antal av 100.";

/** Cirkeln som binder ihop vanorna. Varje steg länkar till en pelare. */
export const systemLoop = {
  title: "Systemkartan",
  intro:
    "Vanorna hänger ihop i en cirkel. Den kan snurra åt båda hållen, och du kan kliva in var som helst. Sömnen är den lättaste ingången.",
  down: {
    label: "När cirkeln snurrar nedåt",
    steps: [
      { text: "Kort sömn", pillar: "somn" },
      { text: "Mer hunger och sötsug", pillar: "somn" },
      { text: "Godis och småätande", pillar: "socker" },
      { text: "Vikten går upp, särskilt runt midjan", pillar: "vikt" },
      { text: "Mer snarkning", pillar: "vikt" },
      { text: "Sämre sömn", pillar: "somn" },
    ] as { text: string; pillar: PillarId }[],
  },
  up: {
    label: "När cirkeln snurrar uppåt",
    steps: [
      { text: "Tidigare sängtid, koffeinet tidigare", pillar: "koffein" },
      { text: "Mindre hunger och sötsug", pillar: "somn" },
      { text: "Lättare att vänta ut suget", pillar: "socker" },
      { text: "Vikten går ner, blodtrycket sjunker", pillar: "vikt" },
      { text: "Mindre snarkning", pillar: "vikt" },
      { text: "Bättre sömn", pillar: "somn" },
    ] as { text: string; pillar: PillarId }[],
  },
  sources: ["zhu2019", "alkhatib2016", "neter2003", "malhotra2024"] as SourceId[],
};

/** Hur långt före sängtid koffeinet bör vara intaget, enligt Gardiner 2023. */
export const caffeineTimeline: { label: string; hoursBeforeBed: number }[] = [
  { label: "Stor dos (cirka 217 mg), som en stor energidryck – kolla burken", hoursBeforeBed: 13.2 },
  { label: "En kopp kaffe (cirka 107 mg)", hoursBeforeBed: 8.8 },
];
export const caffeineTimelineSources: SourceId[] = ["gardiner2023"];

export const pillars: Pillar[] = [
  {
    id: "somn",
    title: "Sömn",
    icon: "Moon",
    group: "Sömn och energi",
    short: "Sömnen styr hunger, sötsug, humör och blodsocker dagen efter. Just nu är den din största hävstång.",
    chain: [
      "Du sover för kort",
      "Hungern ökar, och hjärnans belöningssystem reagerar starkare på mat",
      "Du äter i snitt 250–385 kcal mer per dag",
      "Kroppen hanterar blodsocker sämre",
      "Över månader blir det svårare att gå ner i vikt",
    ],
    evidence: [
      {
        text: "I 41 experiment ökade hungern när sömnen kortades, och deltagarna åt i snitt 253 kcal mer per dag. Insulinkänsligheten sjönk, och vikten gick upp lite redan under studierna.",
        strength: 3,
        sources: ["zhu2019"],
      },
      {
        text: "En sammanställning av 11 experiment: 385 kcal mer per dag efter för lite sömn. Kroppen gjorde inte av med mer energi, så överskottet blev kvar.",
        strength: 3,
        sources: ["alkhatib2016"],
      },
      {
        text: "När sömnen var 5,5 timmar eller kortare åt man i snitt cirka 200 kcal mer per dag.",
        strength: 3,
        sources: ["fenton2020"],
      },
      {
        text: "Unga män som fick sova 4 timmar en natt åt cirka 560 kcal mer dagen efter.",
        strength: 3,
        sources: ["brondel2010"],
      },
      {
        text: "I studier med 5 miljoner personer hänger kort sömn ihop med övervikt, typ 2-diabetes och högt blodtryck. Genetiska studier tyder på att en del av sambandet är orsak, inte bara samband.",
        strength: 2,
        sources: ["itani2016", "yang2024"],
      },
    ],
    dose: "8 timmar i sängen så länge valpen går ut på nätterna. Det ger ungefär 7 timmars sömn. Effekterna syntes tydligt vid sömn på 5,5 timmar eller mindre.",
    you: "Du sover i snitt 5 t 48 min. Det ligger nära den nivå där studierna ser störst effekt. Varje kvart mer i sängen räknas.",
    ifNot: [
      {
        when: "Dagar",
        text: "Mer hunger och sötsug dagen efter en kort natt.",
        sources: ["zhu2019", "brondel2010"],
      },
      {
        when: "Månader",
        text: "Några hundra kcal extra om dagen kan vara skillnaden mellan att vikten står still och att den går ner, även när du gör allt annat rätt.",
        sources: ["alkhatib2016"],
      },
      {
        when: "År",
        text: "Kort sömn hänger ihop med mer övervikt, typ 2-diabetes och högt blodtryck.",
        sources: ["itani2016", "yang2024"],
      },
    ],
    reversible:
      "Ja. Effekterna i experimenten kom inom några dagar och handlar om hur kroppen fungerar just nu. Det tyder på att mer sömn hjälper lika snabbt, men det är mindre studerat. En tidigare sängtid hjälper fler vanor samtidigt än något annat.",
    related: ["koffein", "socker", "vikt"],
  },
  {
    id: "koffein",
    title: "Koffein och energidryck",
    icon: "Coffee",
    group: "Sömn och energi",
    short: "Koffein stannar i kroppen i många timmar och tar sömn från dig utan att du märker det.",
    chain: [
      "Koffein blockerar kroppens trötthetssignal",
      "Blockeringen håller i sig i många timmar",
      "Du somnar senare och sover ytligare",
      "Kortare sömn ger mer hunger och sötsug dagen efter",
    ],
    evidence: [
      {
        text: "I 24 studier minskade koffein sömnen med i snitt 45 minuter och den djupa sömnen med 11 minuter.",
        strength: 3,
        sources: ["gardiner2023"],
      },
      {
        text: "En kopp kaffe bör drickas minst 8,8 timmar före sängdags. En stor dos, cirka 217 mg, minst 13,2 timmar före.",
        strength: 3,
        sources: ["gardiner2023"],
      },
      {
        text: "400 mg koffein störde sömnen även när det togs 6 timmar före sängdags.",
        strength: 3,
        sources: ["drake2013"],
      },
      {
        text: "100 mg påverkade inte sömnen, inte ens 4 timmar före sängdags. 400 mg påverkade sömnen ända upp till 12 timmar före, och när det togs 8 eller 12 timmar före märkte deltagarna inte själva att sömnen blivit sämre.",
        strength: 3,
        sources: ["gardiner2024"],
      },
    ],
    dose: "Ta koffeinet tidigt på dagen. En kopp kaffe senast cirka 9 timmar före sängdags. En stor energidryck helst på förmiddagen. Kolla hur många mg som står på burken.",
    you: "Appen räknar med 8 timmar före sängdags. Det fungerar bra för en kopp kaffe. För energidrycken är det säkrare att dricka den på förmiddagen eller byta den mot en kopp kaffe.",
    ifNot: [
      {
        when: "Dagar",
        text: "Kortare och ytligare sömn, ofta utan att du märker det själv.",
        sources: ["gardiner2024"],
      },
      {
        when: "Månader",
        text: "Den förlorade sömnen förstärker sötsuget, och det gör matvanorna svårare.",
        sources: ["gardiner2023", "zhu2019"],
      },
    ],
    reversible:
      "Ja, helt. Effekten är kortvarig. Flyttar du koppen tidigare på dagen påverkas sömnen redan samma natt.",
    related: ["somn", "socker"],
  },
  {
    id: "socker",
    title: "Godis, socker och ultraprocessat",
    icon: "Candy",
    group: "Mat och vikt",
    short: "Godis och snacks är gjorda för att vara lätta att äta mycket av. Problemet ligger i hur maten är gjord, inte i din viljestyrka.",
    chain: [
      "Godis och snacks är energitäta, extra goda och kräver nästan ingen tuggning",
      "Du hinner äta mycket innan mättnaden kommer ikapp",
      "Det blir lätt ett energiöverskott",
      "Överskottet lagras som fett, också runt midjan och i organen",
      "Med mer fett där blir blodsockret svårare att hålla jämnt",
    ],
    evidence: [
      {
        text: "Ultraprocessad mat är tillverkad för att vara extra god, energität och lätt att äta snabbt. Det driver överätning.",
        strength: 2,
        sources: ["monteiro2025"],
      },
      {
        text: "En genomgång av 45 sammanställningar med nästan 10 miljoner personer fann starkast stöd för samband med hjärt-kärlsjukdom och typ 2-diabetes, och starkt stöd för samband med övervikt, depression och sömnproblem.",
        strength: 2,
        sources: ["lane2024"],
      },
      {
        text: "Socker hängde ihop med sämre hälsa i många utfall, bland annat högre vikt och mer fett i organen. Forskarna föreslår under 25 g tillsatt socker per dag och högst en sockerdryck i veckan.",
        strength: 2,
        sources: ["huang2023"],
      },
      {
        text: "Ärligt: stödet är starkast för söta drycker. För socker i fast form, som godis, är bevisen svagare.",
        strength: 1,
        sources: ["yan2022"],
      },
    ],
    dose: "Inget godis hemma, och godis en planerad gång i veckan utan dåligt samvete. Det är målet i din plan, och det räcker.",
    you: "Energidrycken är sockerfri. Då är den källa som har starkast stöd i forskningen, söta drycker, redan borta. Det som återstår är godiset.",
    ifNot: [
      {
        when: "Månader",
        text: "Några hundra kcal godis om dagen är ofta skillnaden mellan att vikten står still och att den går ner.",
        sources: ["monteiro2025"],
      },
      {
        when: "År",
        text: "Mycket ultraprocessad mat hänger ihop med övervikt, typ 2-diabetes och hjärt-kärlsjukdom. Med diabetes i släkten väger det tyngre för dig.",
        sources: ["lane2024", "huang2023"],
      },
    ],
    reversible:
      "Ja. Det starkaste beviset finns under Vikt och midja: i en grupp med förhöjt blodsocker halverade små förändringar risken för diabetes, och effekten höll i decennier.",
    related: ["vikt", "somn", "fiber"],
  },
  {
    id: "vikt",
    title: "Vikt, midja och blodtryck",
    icon: "Scale",
    group: "Mat och vikt",
    short: "Redan några kilo mindre runt midjan ger mätbar effekt på blodtryck, blodsocker och snarkning.",
    chain: [
      "Något mindre energi in än ut, vecka efter vecka",
      "Fettet minskar, också runt midjan",
      "Blodtrycket sjunker",
      "Kroppen hanterar blodsocker bättre",
      "Mindre tryck runt halsen ger mindre snarkning",
    ],
    evidence: [
      {
        text: "Finska diabetesstudien: medelålders personer med förhöjt blodsocker fick hjälp med mat, fiber, rörelse och vikt. De gick ner cirka 4 kg det första året. Efter 4 år hade 11 av 100 fått diabetes, jämfört med 23 av 100 i gruppen utan hjälp.",
        strength: 3,
        sources: ["tuomilehto2001"],
      },
      {
        text: "Effekten höll: efter 23 år hade livsstilsgruppen i snitt fått cirka 4 diabetesfria år extra. En amerikansk studie såg cirka 3,5 extra år efter 21 år.",
        strength: 3,
        sources: ["lindstrom2025", "knowler2025"],
      },
      {
        text: "Varje kilo viktnedgång sänkte blodtrycket med ungefär 1 mmHg. Vid mer än 5 kg sjönk det övre trycket med i snitt cirka 6–7 mmHg.",
        strength: 3,
        sources: ["neter2003"],
      },
      {
        text: "Hos personer med sömnapné hängde 20 % lägre BMI ihop med drygt hälften färre andningsuppehåll per natt.",
        strength: 2,
        sources: ["malhotra2024"],
      },
    ],
    dose: "Cirka 0,5 kg i veckan, och följ snittet för 7 dagar som i planen. I studierna kom effekterna redan vid 4–5 kg.",
    you: "Delmål 1 (86 kg) innebär mer viktnedgång än de 4–5 kg som gav effekt i studierna. Snarkningen tar du upp vid läkarbesöket.",
    ifNot: [
      {
        when: "År",
        text: "I den finska studien fick 23 av 100 diabetes inom 4 år i gruppen som inte fick hjälp. Med diabetes i släkten är vikten runt midjan den faktor du själv påverkar mest.",
        sources: ["tuomilehto2001"],
      },
      {
        when: "År",
        text: "Obehandlad sömnapné hänger ihop med högt blodtryck och hjärt-kärlsjukdom. Därför är snarkningen värd att ta upp med läkaren. Undersökningen görs ofta hemma, medan du sover.",
        sources: ["abusalman2020"],
      },
    ],
    ifNotArray: {
      title: "Av 100 personer med förhöjt blodsocker: så många fick diabetes på 4 år",
      of: 100,
      groups: [
        { label: "Utan hjälp", count: 23 },
        { label: "Med livsstilshjälp, cirka 4 kg lättare", count: 11 },
      ],
      caption: "12 av 100 slapp diabetes tack vare förändringen.",
      sources: ["tuomilehto2001"],
    },
    reversible:
      "Ja. Det här är det starkaste beviset i hela kunskapsbanken: små förändringar gav stor effekt, och effekten höll i över 20 år.",
    related: ["socker", "somn", "fiber"],
  },
  {
    id: "protein",
    title: "Protein",
    icon: "Bean",
    group: "Mat och vikt",
    short: "Träningen är signalen och proteinet är byggmaterialet. Det ena utan det andra ger mindre.",
    chain: [
      "Styrkepasset signalerar till musklerna att bygga",
      "Proteinet ger byggstenarna, aminosyrorna",
      "Musklerna blir starkare och lite större",
      "Starkare muskler gör vardagen lättare och bromsar nedgången med åren",
    ],
    evidence: [
      {
        text: "I 49 experiment gav mer protein större ökning av styrka och muskelmassa vid styrketräning. Effekten planade ut vid cirka 1,6 g per kg kroppsvikt och dag.",
        strength: 3,
        sources: ["morton2017"],
      },
      {
        text: "Mer protein ökade styrkan bara när det kombinerades med styrketräning.",
        strength: 3,
        sources: ["tagawa2022"],
      },
    ],
    dose: "Cirka 130 g per dag, fördelat på alla måltider. Det ligger nära den nivå där effekten planar ut.",
    you: "Mejeri, soja och baljväxter räcker gott. Du behöver inget proteinpulver.",
    curve: {
      xLabel: "Protein, gram per kg kroppsvikt och dag",
      points: [
        [0.8, 0],
        [1.0, 0.35],
        [1.2, 0.62],
        [1.4, 0.84],
        [1.6, 1],
        [2.0, 1],
        [2.4, 1],
      ],
      zone: { from: 1.35, to: 1.7, label: "Din plan, beroende på vikt" },
      note: curveNote,
      sources: ["morton2017"],
    },
    ifNot: [
      {
        when: "Månader",
        text: "Du får ut mindre av passen, och styrkan ökar långsammare.",
        sources: ["morton2017"],
      },
    ],
    reversible: "Ja. Nyttan börjar med nästa måltid och nästa pass.",
    related: ["styrka", "vikt"],
  },
  {
    id: "fiber",
    title: "Fiber, grönsaker och fullkorn",
    icon: "Wheat",
    group: "Mat och vikt",
    short: "Fiber mättar, gör att blodsockret stiger långsammare och ger tarmens bakterier mat.",
    chain: [
      "Fiber från baljväxter, fullkorn, grönsaker och frukt",
      "Maten tar mer plats och bryts ner långsammare",
      "Du blir mätt längre och blodsockret blir jämnare",
      "Lägre vikt, blodtryck och kolesterol i studierna",
    ],
    evidence: [
      {
        text: "185 befolkningsstudier och 58 experiment: de som åt mest fiber hade tydligt lägre risk för hjärt-kärlsjukdom, typ 2-diabetes och tjocktarmscancer. I experimenten sjönk vikt, blodtryck och kolesterol.",
        strength: 2,
        sources: ["reynolds2019"],
      },
      {
        text: "Fullkorn hängde ihop med lägre risk för hjärt-kärlsjukdom och för tidig död. 90 g fullkorn om dagen är ungefär 3 portioner, till exempel två skivor fullkornsbröd och en skål gröt.",
        strength: 2,
        sources: ["aune2016"],
      },
    ],
    dose: "Minst 25–29 g fiber per dag. Lite mer än så gav ännu lite mer nytta.",
    you: "Baljväxterna i slow cooker-rätterna, havren och 2 frukter om dagen täcker en stor del.",
    curve: {
      xLabel: "Fiber, gram per dag",
      points: [
        [10, 0],
        [15, 0.35],
        [20, 0.6],
        [25, 0.85],
        [29, 0.95],
        [35, 1],
        [40, 1.03],
      ],
      zone: { from: 25, to: 29, label: "Rekommenderad nivå" },
      note: curveNote,
      sources: ["reynolds2019"],
    },
    ifNot: [
      {
        when: "Månader",
        text: "Mindre mättnad mellan måltiderna gör det svårare att stå emot småätandet.",
        sources: ["reynolds2019"],
      },
    ],
    reversible: "Ja. Varje måltid räknas på nytt.",
    related: ["socker", "vikt"],
  },
  {
    id: "styrka",
    title: "Styrketräning",
    icon: "Dumbbell",
    group: "Träning och kropp",
    short: "Muskelstyrka är ett av de tydligaste tecknen på ett långt och självständigt liv. Cirka en timme i veckan räcker långt.",
    chain: [
      "Musklerna belastas lite mer än de är vana vid",
      "De svarar med att bli starkare, och nervsystemet lär sig använda dem bättre",
      "Styrkan bromsar den naturliga nedgången som börjar runt 30–40 års ålder",
      "Vardagen förblir lätt: bära, lyfta, resa sig och klara dig själv",
    ],
    evidence: [
      {
        text: "Styrketräning hängde ihop med lägre risk för för tidig död, hjärt-kärlsjukdom, cancer och diabetes. Mest nytta syntes vid 30–60 minuter i veckan.",
        strength: 2,
        sources: ["momma2022"],
      },
      {
        text: "I en studie med 147 000 personer över 30 år planade nyttan ut vid cirka 2 timmar i veckan, och den kom utöver nyttan av kondition.",
        strength: 2,
        sources: ["zhang2026"],
      },
      {
        text: "Svensk studie där 427 personer födda 1958 följdes från 16 till 63 års ålder: förmågan toppade vid 26–36 år och sjönk sedan 0,3–0,6 % per år, snabbare med åren. De som blev aktiva i vuxen ålder presterade bättre.",
        strength: 2,
        sources: ["westerstahl2025"],
      },
      {
        text: "Styrka försvinner 2–5 gånger snabbare än muskelmassa med åldern, och låg styrka är en tydligare varningssignal än lite muskler.",
        strength: 2,
        sources: ["mitchell2012", "goodpaster2006"],
      },
      {
        text: "Ett starkt handgrepp hänger ihop med god hälsa längre fram. Därför finns bär och häng i programmet.",
        strength: 2,
        sources: ["lopezbueno2022"],
      },
      {
        text: "Uppehåll gör mindre än man tror: 32-åringar som pausade i 10 veckor tappade en del men fick snabbt tillbaka det, och de slutade lika starka som de som tränat hela tiden.",
        strength: 3,
        sources: ["halonen2024"],
      },
    ],
    dose: "2–3 pass om cirka 20 minuter i veckan, med minst 3 reps kvar i varje set. Det är din plan.",
    you: "Du ligger mitt i den zon där nyttan är som störst. Mer är inte bättre.",
    curve: {
      xLabel: "Minuter styrketräning per vecka",
      points: [
        [0, 0],
        [30, 0.75],
        [60, 1],
        [90, 1],
        [120, 0.97],
        [150, 0.92],
      ],
      zone: { from: 60, to: 90, label: "Din plan" },
      note: curveNote,
      sources: ["momma2022", "zhang2026"],
    },
    ifNot: [
      {
        when: "År",
        text: "Utan styrketräning sjunker styrkan långsamt redan nu och snabbare efter 50. Det märks först i vardagen: det blir tyngre att bära, lyfta och resa sig.",
        sources: ["westerstahl2025", "mitchell2012"],
      },
    ],
    reversible:
      "Ja, i alla åldrar. Musklerna har ett minne: äldre män som pausat i 12 veckor var tillbaka på samma styrka efter mindre än 8 veckors träning. Missade veckor spelar nästan ingen roll. Åren gör det.",
    related: ["protein", "skelett", "balans"],
  },
  {
    id: "steg",
    title: "Steg och vardagsrörelse",
    icon: "Footprints",
    group: "Träning och kropp",
    short: "Här är du redan klar. Dina steg ligger långt över den nivå där nyttan planar ut.",
    chain: [
      "Gång och cykling varje dag",
      "Hjärtat, kärlen och musklerna får jobba lagom mycket, ofta",
      "Bättre kondition och lägre risk för de vanligaste folksjukdomarna",
    ],
    evidence: [
      {
        text: "Nyttan av steg ökar tydligt upp till 5 000–7 000 steg om dagen.",
        strength: 2,
        sources: ["ding2025"],
      },
      {
        text: "För den som är under 60 fortsätter nyttan upp till cirka 8 000–10 000 steg om dagen.",
        strength: 2,
        sources: ["paluch2022"],
      },
    ],
    dose: "Cirka 8 000–10 000 steg om dagen.",
    you: "Cirka 16 800 steg om dagen, plus cykeln. Det här är klart.",
    curve: {
      xLabel: "Steg per dag",
      points: [
        [0, 0],
        [2000, 0.15],
        [4000, 0.45],
        [6000, 0.75],
        [8000, 0.92],
        [10000, 1],
        [14000, 1],
        [18000, 1],
      ],
      zone: { from: 8000, to: 10000, label: "Här planar nyttan ut" },
      marker: { x: 16800, label: "Du" },
      note: curveNote,
      sources: ["ding2025", "paluch2022"],
    },
    ifNot: [
      {
        when: "År",
        text: "Inte aktuellt för dig i dag. Om livet ändras, till exempel med ett jobb där du sitter still, är det här den första vanan att skydda.",
        sources: ["paluch2022"],
      },
    ],
    reversible: "Ja. Nyttan kommer redan vid några tusen steg om dagen.",
    related: ["styrka", "skelett"],
  },
  {
    id: "skelett",
    title: "Skelett",
    icon: "Bone",
    group: "Träning och kropp",
    short: "Skelettet blir starkare av vikt och stötar. Cykling ger inget av det, och därför finns stående övningar och bär i programmet.",
    chain: [
      "Benet böjs en aning när det bär vikt eller tar emot en stöt",
      "Bencellerna känner av det och bygger mer ben",
      "Högre bentäthet ger en större reserv",
      "Reserven avgör hur starkt skelettet är vid 70 och 80",
    ],
    evidence: [
      {
        text: "Cyklister har oftare lägre bentäthet i ländryggen än löpare.",
        strength: 2,
        sources: ["rector2008", "olmedillas2012"],
      },
      {
        text: "Tunga stående lyft med små stötar ökade bentätheten i rygg och höft hos medelålders och äldre män.",
        strength: 3,
        sources: ["harding2020"],
      },
      {
        text: "Lyft med snabb uppåtfas fungerar redan vid 2 pass i veckan, men effekten försvinner om man slutar.",
        strength: 2,
        sources: ["haque2023"],
      },
      {
        text: "Hos cyklister räckte några minuters hopp om dagen för att bevara bentätheten i höften.",
        strength: 2,
        sources: ["hilkens2023"],
      },
    ],
    dose: "Stående övningar 2 gånger i veckan och medvetna bär i stallet. Hopp först när läkaren och foten säger ja, i fas 4.",
    you: "Mycket gång och tungt stallarbete ger dig en bra grund. Faserna bygger på resten.",
    ifNot: [
      {
        when: "År",
        text: "Med bara cykling och liggande övningar byggs mindre reserv. Det märks inte nu, utan först långt senare i livet.",
        sources: ["olmedillas2012"],
      },
    ],
    reversible: "Ja. I studien ovan ökade bentätheten hos män som redan hade låg bentäthet.",
    related: ["styrka", "balans", "foten"],
  },
  {
    id: "balans",
    title: "Balans",
    icon: "PersonStanding",
    group: "Träning och kropp",
    short: "Balans försvinner om den inte används, men den går att träna. 2 minuter om dagen när du ändå står still räcker.",
    chain: [
      "Du står på ett ben",
      "Små muskler i fot, ankel och höft och hjärnans balanssystem tränas",
      "Kroppen reagerar snabbare när du snubblar eller halkar",
      "Färre fall längre fram i livet",
    ],
    evidence: [
      {
        text: "Att klara 10 sekunder på ett ben hänger ihop med god hälsa i medelåldern och senare.",
        strength: 2,
        sources: ["araujo2022"],
      },
      {
        text: "Bättre balans vid 53 års ålder hängde ihop med färre fall vid 60–70 års ålder.",
        strength: 2,
        sources: ["blodgett2022"],
      },
      {
        text: "Övningar för balans och benstyrka minskar fall tydligt hos äldre.",
        strength: 3,
        sources: ["colonemeric2024"],
      },
    ],
    dose: "1 minut per ben, morgon och kväll, medan du borstar tänderna.",
    you: "Den tar ingen extra tid. Gör den svårare steg för steg när den känns lätt.",
    ifNot: [
      {
        when: "År",
        text: "Balansen blir sämre om den inte används, och fall blir vanligare med åren.",
        sources: ["blodgett2022", "colonemeric2024"],
      },
    ],
    reversible: "Ja. Balans svarar på träning i alla åldrar.",
    related: ["styrka", "foten"],
  },
  {
    id: "rorlighet",
    title: "Rörlighet",
    icon: "Move",
    group: "Träning och kropp",
    short: "Rörlighet handlar om att kroppen fungerar i vardagen. 10 minuter i veckan ger nästan all effekt.",
    chain: [
      "Du stretchar, eller tränar genom hela rörelsen",
      "Musklerna vänjer sig vid töjningen och nervsystemet släpper efter",
      "Du rör dig längre i lederna",
      "Det blir lättare att sitta på huk vid hovarna, ta på skor och resa dig från golvet",
    ],
    evidence: [
      {
        text: "Statisk stretch ökar rörligheten. Effekten var som störst redan vid cirka 10 minuter i veckan sammanlagt.",
        strength: 3,
        sources: ["ingram2024"],
      },
      {
        text: "Styrketräning genom hela rörelsen ökar rörligheten ungefär lika mycket som stretch.",
        strength: 3,
        sources: ["alizadeh2023"],
      },
      {
        text: "Det finns inget bra stöd för att stretch i sig förlänger livet. Nyttan är att kroppen fungerar och känns mindre stel.",
        strength: 1,
        sources: ["ingram2024"],
      },
    ],
    dose: "2 × 5 minuter i veckan, och gå hela vägen ner i rörelserna på passen.",
    you: "Rörlighetsrutinen i appen ger precis den dosen.",
    curve: {
      xLabel: "Minuter stretch per vecka",
      points: [
        [0, 0],
        [5, 0.7],
        [10, 1],
        [20, 1],
        [30, 1],
      ],
      marker: { x: 10, label: "Din plan" },
      note: curveNote,
      sources: ["ingram2024"],
    },
    ifNot: [
      {
        when: "År",
        text: "Rörlighet som inte används minskar långsamt. Det märks som stelhet när du ska ner på huk, vrida dig eller resa dig från golvet.",
        sources: ["ingram2024"],
      },
    ],
    reversible: "Ja. Studierna ser effekt efter några veckors regelbunden stretch.",
    related: ["styrka", "balans"],
  },
  {
    id: "foten",
    title: "Foten",
    icon: "Footprints",
    group: "Träning och kropp",
    short: "Fotsulan blir bättre av rätt belastning och tid. Smärtan får vara högst 3 av 10.",
    chain: [
      "Senplattan under foten är irriterad",
      "Lagom belastning gör vävnaden starkare",
      "Stretch och rullning lindrar",
      "Tid och tålamod gör det mesta av jobbet",
    ],
    evidence: [
      {
        text: "Tunga tåhävningar med en handduk under tårna gav snabbare förbättring efter 3 månader än bara stretch. Efter ett år var resultaten lika.",
        strength: 3,
        sources: ["rathleff2014"],
      },
      {
        text: "Tunga tåhävningar hjälper, men gör sällan foten helt bra på egen hand.",
        strength: 2,
        sources: ["riel2019"],
      },
    ],
    dose: "5 minuter om dagen. Från fas 2: tunga tåhävningar varannan dag.",
    you: "Står det still kan du boka en fysioterapeut utan remiss.",
    ifNot: [
      {
        when: "Månader",
        text: "Utan rehab tar det ofta längre tid. I studien var resultaten ändå lika efter ett år, oavsett metod.",
        sources: ["rathleff2014"],
      },
    ],
    reversible: "Ja. Rehaben gör vägen kortare.",
    related: ["balans", "skelett"],
  },
  {
    id: "andning",
    title: "Andning och lugn",
    icon: "Wind",
    group: "Lugn och människor",
    short: "Långsam andning med lång utandning är kroppens egen broms. Den fungerar direkt.",
    chain: [
      "Du andas långsamt och andas ut längre än du andas in",
      "Vagusnerven, kroppens bromsnerv, aktiveras",
      "Pulsen och blodtrycket går ner",
      "Kroppen säger till hjärnan att det är lugnt, och ångesten minskar",
    ],
    evidence: [
      {
        text: "223 studier: långsam andning ökar pulsvariationen, ett mått på kroppens broms. Effekten syns under övningen, direkt efter och efter flera veckors träning.",
        strength: 3,
        sources: ["laborde2022"],
      },
      {
        text: "Experiment: andningsövningar minskade stress och ångest, med små till måttliga effekter.",
        strength: 3,
        sources: ["fincham2023"],
      },
      {
        text: "Långsam andning sänkte det övre blodtrycket direkt.",
        strength: 2,
        sources: ["shao2024"],
      },
    ],
    dose: "5–10 minuter om dagen, och SOS-andningen när ångesten kommer.",
    you: "Andning 4–6 i appen (in 4 sekunder, ut 6 sekunder) är precis den här sortens övning.",
    ifNot: [
      {
        when: "Dagar",
        text: "Inget farligt händer. Du går bara miste om ett verktyg som fungerar direkt.",
        sources: ["laborde2022"],
      },
    ],
    reversible: "Ja. Effekten kommer redan under första övningen.",
    related: ["kbt", "somn"],
  },
  {
    id: "kbt",
    title: "KBT och ångest",
    icon: "Brain",
    group: "Lugn och människor",
    short: "Ångest går att behandla, och KBT via internet fungerar lika bra som KBT på mottagning.",
    chain: [
      "En rädd tanke gör att du undviker eller kontrollerar",
      "Det ger lättnad en kort stund",
      "Hjärnan drar slutsatsen att faran var verklig, och rädslan växer",
      "KBT vänder kedjan: du närmar dig det svåra steg för steg, och hjärnan lär om",
    ],
    evidence: [
      {
        text: "64 studier: KBT via internet hade stor effekt på ångest och depression, lika stor som KBT på plats. Av 7 personer som gick behandlingen blev ungefär 3 tydligt bättre tack vare den.",
        strength: 3,
        sources: ["andrews2018"],
      },
      {
        text: "Digitala behandlingar mot ångest hade stor effekt, både med och utan behandlare.",
        strength: 3,
        sources: ["pauley2021"],
      },
    ],
    dose: "Ett behandlingsprogram via 1177 eller en digital vårdgivare.",
    you: "Det här är det enskilt bästa verktyget mot dödsångest och hälsoångest. Appen kan stötta, men den ersätter inte behandling.",
    iconArray: {
      title: "Av 7 personer som gör KBT via internet",
      of: 7,
      groups: [{ label: "Tydligt bättre tack vare behandlingen", count: 3 }],
      caption: "Fler blir bättre totalt. Det här är de som inte hade blivit bättre utan behandlingen.",
      sources: ["andrews2018"],
    },
    ifNot: [
      {
        when: "Månader",
        text: "Ångest är inte farlig, men obehandlad tar den mycket tid och kraft. Undvikande håller rädslan vid liv.",
        sources: ["andrews2018"],
      },
    ],
    reversible: "Ja. Effekten höll i sig vid uppföljningen.",
    related: ["andning", "socialt"],
  },
  {
    id: "socialt",
    title: "Människor runt dig",
    icon: "Users",
    group: "Lugn och människor",
    short: "Nära relationer hänger ihop med livslängd lika starkt som välkända levnadsvanor.",
    chain: [
      "Regelbunden kontakt med människor du tycker om",
      "Stöd, mening och mindre stress",
      "Lättare att orka med vanorna och att återhämta dig",
      "Ett längre och bättre liv",
    ],
    evidence: [
      {
        text: "148 studier med 309 000 personer: starka sociala relationer hängde ihop med lika stor skillnad i överlevnad som välkända levnadsvanor.",
        strength: 2,
        sources: ["holtlunstad2010"],
      },
      {
        text: "90 studier: isolering och ensamhet hängde ihop med kortare liv.",
        strength: 2,
        sources: ["wang2023"],
      },
    ],
    dose: "Ett riktigt samtal eller möte i veckan med någon utanför hemmet.",
    you: "Din sambo mår dåligt och djuren tar mycket tid. Därför behöver du någon som stöttar dig.",
    ifNot: [
      {
        when: "År",
        text: "Isolering smyger sig på när vardagen är full, och den hänger ihop med sämre hälsa.",
        sources: ["wang2023"],
      },
    ],
    reversible: "Ja. Ett samtal i veckan räcker som start.",
    related: ["kbt", "andning"],
  },
];

export const pillarGroups: Pillar["group"][] = [
  "Sömn och energi",
  "Mat och vikt",
  "Träning och kropp",
  "Lugn och människor",
];

export function pillarById(id: PillarId): Pillar {
  const p = pillars.find((x) => x.id === id);
  if (!p) throw new Error(`Okänd pelare: ${id}`);
  return p;
}

/** Alla källor en pelare citerar, i ordning och utan dubbletter. */
export function pillarSources(p: Pillar): SourceId[] {
  const all = [
    ...p.evidence.flatMap((e) => e.sources),
    ...(p.curve?.sources ?? []),
    ...(p.iconArray?.sources ?? []),
    ...p.ifNot.flatMap((h) => h.sources),
    ...(p.ifNotArray?.sources ?? []),
  ];
  return [...new Set(all)];
}

/** Dagens checklista → pelaren som förklarar varför. Används för "i"-knappen på Idag. */
export const checklistPillar: Record<string, PillarId> = {
  breakfast: "protein",
  footrehab: "foten",
  "balance-am": "balans",
  "balance-pm": "balans",
  lunchbox: "protein",
  fruits: "fiber",
  veggies: "fiber",
  water: "koffein",
  protein: "protein",
  strength: "styrka",
  mobility: "rorlighet",
  kitchen: "socker",
  calm: "andning",
  bed: "somn",
};
