/**
 * Så gör du: en guide per övning i passen, fotrehaben, rörlighetsrutinen, balansen och bären i stallet.
 * Id:n för passövningarna är samma som Exercise.id i content.ts.
 */
import type { PillarId } from "./knowledge";
import type { SourceId } from "./sources";

/** Regionerna i kroppskartan. Framsida och baksida ritas bredvid varandra. */
export type MuscleRegion =
  | "brost"
  | "axlar"
  | "biceps"
  | "triceps"
  | "underarmar"
  | "ovre-rygg"
  | "lats"
  | "landrygg"
  | "mage"
  | "sidor"
  | "sate"
  | "framsida-lar"
  | "baksida-lar"
  | "insida-lar"
  | "vader"
  | "fotter";

export const muscleNames: Record<MuscleRegion, string> = {
  brost: "Bröst",
  axlar: "Axlar",
  biceps: "Framsida överarm",
  triceps: "Baksida överarm",
  underarmar: "Underarmar och grepp",
  "ovre-rygg": "Övre rygg",
  lats: "Breda ryggmuskeln",
  landrygg: "Ländrygg",
  mage: "Mage",
  sidor: "Sidan av bålen",
  sate: "Säte",
  "framsida-lar": "Framsida lår",
  "baksida-lar": "Baksida lår",
  "insida-lar": "Insida lår",
  vader: "Vader",
  fotter: "Fötter",
};

/** Var regionen syns i kroppskartan. */
export const muscleView: Record<MuscleRegion, "fram" | "bak" | "båda"> = {
  brost: "fram",
  axlar: "båda",
  biceps: "fram",
  triceps: "bak",
  underarmar: "båda",
  "ovre-rygg": "bak",
  lats: "bak",
  landrygg: "bak",
  mage: "fram",
  sidor: "båda",
  sate: "bak",
  "framsida-lar": "fram",
  "baksida-lar": "bak",
  "insida-lar": "fram",
  vader: "bak",
  fotter: "båda",
};

export type GuideGroup = "Pass A" | "Pass B" | "Fas 2–4" | "Fotrehab" | "Rörlighet" | "Balans och bär";

export interface ExerciseGuide {
  id: string;
  name: string;
  group: GuideGroup;
  /** Var övningen finns, t.ex. "Pass A · från fas 1". */
  where: string;
  equipment: string;
  primary: MuscleRegion[];
  secondary: MuscleRegion[];
  setup: string;
  steps: string[];
  breathing: string;
  mistakes: { wrong: string; fix: string }[];
  easier: string;
  /** Visas för stående övningar och allt som belastar foten. */
  footNote?: string;
  why: string;
  pillar: PillarId;
  sources: SourceId[];
  /** Sökfras på engelska till YouTube, där utbudet är störst. */
  video: string;
}

export const guideSafety =
  "Minst 3 reps kvar i varje set. Andas ut när du tar i och håll aldrig andan. Avbryt vid bröstsmärta, hjärtklappning, yrsel eller ovanlig andfåddhet.";

export const videoNote =
  "Öppnar en sökning på YouTube. Välj en video från en fysioterapeut eller tränare, och följ stegen här om något skiljer sig.";

export function videoUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

const FOOT_STANDING =
  "Stående övning: skor på om fotsulan är öm. Smärtan får vara högst 3 av 10, under och dagen efter.";

export const exerciseGuides: ExerciseGuide[] = [
  // ───────────── Pass A ─────────────
  {
    id: "kb-golvpress",
    name: "KB golvpress",
    group: "Pass A",
    where: "Pass A · från fas 1",
    equipment: "Kettlebell, matta",
    primary: ["brost", "triceps"],
    secondary: ["axlar", "mage"],
    setup:
      "Sätt dig på golvet med kettlebellen bredvid dig. Ta den mot bröstet med båda händerna runt handtagets sidor och rulla ner på rygg. Knäna böjda, fötterna i golvet.",
    steps: [
      "Dra skulderbladen lätt bakåt och ner mot golvet.",
      "Pressa kettlebellen rakt upp över bröstet tills armarna är nästan raka.",
      "Sänk lugnt på 2–3 sekunder tills överarmarna nuddar golvet.",
      "Vila överarmarna mot golvet en kort stund, utan att studsa, och pressa igen.",
      "Rulla upp på sidan och sätt dig när setet är klart, med kettlebellen kvar mot bröstet.",
    ],
    breathing: "Andas ut när du pressar upp, in när du sänker.",
    mistakes: [
      { wrong: "Armbågarna rakt ut från kroppen", fix: "Håll dem ungefär 45 grader ut. Det är snällare mot axlarna." },
      { wrong: "Överarmarna studsar mot golvet", fix: "Landa mjukt och vila kort innan du pressar." },
      { wrong: "Svank i ländryggen", fix: "Behåll fötterna i golvet och känn att ryggen ligger kvar." },
    ],
    easier: "Lättare kettlebell, eller färre reps per set.",
    why: "Tränar förmågan att trycka ifrån: resa dig från golvet, skjuta upp en grind, lyfta något över huvudet. Golvet stoppar rörelsen innan axeln hamnar i ett utsatt läge. Därför är den skonsam och säker utan någon som passar dig.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "kettlebell floor press two hands form",
  },
  {
    id: "enarmsrodd",
    name: "Enarmsrodd med knä och hand på soffa",
    group: "Pass A",
    where: "Pass A · från fas 1",
    equipment: "Kettlebell, soffa eller stadig bänk",
    primary: ["lats", "ovre-rygg"],
    secondary: ["biceps", "underarmar", "axlar"],
    setup:
      "Vänster knä och vänster hand på soffan, höger fot i golvet en bit ut. Kettlebellen i höger hand med armen rakt ner. Ryggen rak, ungefär som en bordsskiva, och blicken ner.",
    steps: [
      "Dra kettlebellen mot höften, inte mot bröstet. Armbågen går nära kroppen.",
      "Håll kvar en sekund i toppen och tänk dig att armbågen går mot bakfickan.",
      "Sänk lugnt tills armen är rak igen.",
      "Gör alla reps och byt sedan sida.",
    ],
    breathing: "Andas ut när du drar, in när du sänker.",
    mistakes: [
      { wrong: "Överkroppen vrider sig för att få upp vikten", fix: "Bålen ska vara stilla. Ta en lättare vikt." },
      { wrong: "Axeln åker upp mot örat", fix: "Dra med armbågen bakåt, inte med axeln uppåt." },
      { wrong: "Rund rygg", fix: "Bröstet lite framåt och ryggen lång." },
    ],
    easier: "Lättare kettlebell.",
    why: "Rodd är motvikten till alla pressövningar. En stark övre rygg ger bättre hållning och skyddar axlarna. Greppet tränas samtidigt, och ett starkt handgrepp hänger ihop med god hälsa längre fram.",
    pillar: "styrka",
    sources: ["lopezbueno2022"],
    video: "kettlebell single arm row bench supported form",
  },
  {
    id: "hoftlyft-kb",
    name: "Höftlyft med KB på höften",
    group: "Pass A",
    where: "Pass A · fas 1",
    equipment: "Kettlebell, matta, gärna en vikt handduk",
    primary: ["sate"],
    secondary: ["baksida-lar", "mage"],
    setup:
      "Ligg på rygg med böjda knän och fötterna höftbrett, ungefär en fotlängd från rumpan. Lägg kettlebellen över höftbenen med en handduk under och håll den stilla med båda händerna.",
    steps: [
      "Tryck ner hälarna i golvet och lyft höften.",
      "Stanna när knä, höft och axlar bildar en rak linje.",
      "Krama sätet en sekund i toppen.",
      "Sänk lugnt tills rumpan nästan nuddar golvet, och lyft igen.",
    ],
    breathing: "Andas ut på vägen upp, in på vägen ner.",
    mistakes: [
      { wrong: "Svank i toppen", fix: "Stanna vid rak linje och håll revbenen nere." },
      { wrong: "Känns mest i baksida lår", fix: "Flytta fötterna lite närmare rumpan." },
      { wrong: "Känns i ländryggen", fix: "Spänn magen lätt innan du lyfter." },
    ],
    easier: "Utan kettlebell.",
    why: "Sätet är kroppens största muskel. Den behövs för att resa sig, gå i trappor, bära och skydda ländryggen. Liggande är skonsamt för foten.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "kettlebell glute bridge form",
  },
  {
    id: "dead-bug",
    name: "Dead bug",
    group: "Pass A",
    where: "Pass A · fas 1–2",
    equipment: "Matta",
    primary: ["mage"],
    secondary: ["sidor", "landrygg"],
    setup:
      "Ligg på rygg med armarna rakt upp mot taket. Höfter och knän i 90 grader, som en bordsskiva. Ländryggen ligger lätt mot golvet.",
    steps: [
      "Sänk höger arm bakåt och vänster ben framåt, långsamt, mot golvet.",
      "Stanna när ländryggen vill lyfta från golvet.",
      "För tillbaka och byt: vänster arm och höger ben.",
      "En sänkning per sida räknas som en rep.",
    ],
    breathing: "Andas ut långsamt medan du sänker. Fortsätt andas hela tiden.",
    mistakes: [
      { wrong: "Ländryggen släpper från golvet", fix: "Gör rörelsen kortare." },
      { wrong: "Det går för fort", fix: "Räkna till 3 på vägen ner." },
      { wrong: "Du håller andan", fix: "Andas ut genom munnen medan du sänker." },
    ],
    easier: "Rör bara benen, eller bara armarna.",
    why: "Lär bålen att hålla ryggen stilla medan armar och ben rör sig. Det är precis vad som händer när du bär, lyfter eller halkar. Skyddar ländryggen.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "dead bug exercise proper form beginner",
  },
  {
    id: "sidoplanka",
    name: "Sidoplanka",
    group: "Pass A",
    where: "Pass A · fas 1",
    equipment: "Matta",
    primary: ["sidor"],
    secondary: ["sate", "axlar", "mage"],
    setup:
      "Ligg på sidan med armbågen rakt under axeln. Böj knäna så att fötterna hamnar bakom dig.",
    steps: [
      "Lyft höften tills huvud, höft och knän bildar en rak linje.",
      "Tryck bort golvet med underarmen så att axeln inte sjunker.",
      "Håll tiden och andas lugnt.",
      "Sänk och byt sida.",
    ],
    breathing: "Lugn andning hela tiden. Håll aldrig andan.",
    mistakes: [
      { wrong: "Höften sjunker eller skjuts bakåt", fix: "Skjut höften fram och upp." },
      { wrong: "Axeln kryper upp mot örat", fix: "Tryck bort golvet." },
      { wrong: "Du håller andan", fix: "Räkna andetagen i stället för sekunderna." },
    ],
    easier: "Kortare tid, eller dela upp tiden i två delar.",
    why: "Tränar stabiliteten i sidled. Det är den som håller dig rak när du bär något i en hand, till exempel hinkarna i stallet, och när du står på ett ben.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "kneeling side plank form",
  },

  // ───────────── Pass B ─────────────
  {
    id: "armhavningar-soffa",
    name: "Armhävningar lutande mot soffa",
    group: "Pass B",
    where: "Pass B · från fas 1",
    equipment: "Soffa, stadigt bord eller vägg",
    primary: ["brost", "triceps"],
    secondary: ["axlar", "mage"],
    setup:
      "Händerna på soffkanten, lite bredare än axlarna. Gå bakåt tills kroppen är rak från huvud till häl, eller stå på knä.",
    steps: [
      "Spänn sätet och magen så att kroppen blir en planka.",
      "Sänk bröstet mot soffkanten med armbågarna snett bakåt.",
      "Pressa upp tills armarna är raka.",
    ],
    breathing: "Andas in på vägen ner, ut på vägen upp.",
    mistakes: [
      { wrong: "Höften hänger eller rumpan sticker upp", fix: "Spänn sätet och magen." },
      { wrong: "Huvudet åker först", fix: "Låt bröstet gå först." },
      { wrong: "Soffan glider", fix: "Använd en vägg eller ett tungt bord." },
    ],
    easier: "Högre stöd, till exempel en vägg.",
    footNote: "Du står på tårna. Ömmar fotsulan kan du göra övningen stående på knä.",
    why: "Pressar med armarna medan bålen jobbar som en planka. Två förmågor i en övning.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "incline push up on couch form beginner",
  },
  {
    id: "sittande-rodd",
    name: "Sittande rodd med band runt fötterna",
    group: "Pass B",
    where: "Pass B · från fas 1",
    equipment: "Gummiband, matta",
    primary: ["ovre-rygg", "lats"],
    secondary: ["biceps", "axlar"],
    setup:
      "Sitt på golvet med raka eller lätt böjda ben. Lägg bandet runt mitten av fötterna och greppa ändarna. Sitt högt med rak rygg.",
    steps: [
      "Dra armbågarna bakåt längs sidorna mot nedre revbenen.",
      "För ihop skulderbladen en sekund.",
      "Släpp fram armarna lugnt utan att runda ryggen.",
    ],
    breathing: "Andas ut när du drar, in när du släpper.",
    mistakes: [
      { wrong: "Du lutar dig bakåt för att dra", fix: "Sitt still och låt armarna göra jobbet." },
      { wrong: "Axlarna åker upp", fix: "Håll dem långt från öronen." },
      { wrong: "Rund rygg", fix: "Sitt på en kudde, eller böj knäna lite." },
    ],
    easier: "Greppa bandet längre ut, eller byt till ett lättare band.",
    footNote: "Trycker bandet mot en öm fotsula? Ha skor på, eller fäst bandet runt ett tungt bordsben.",
    why: "Samma nytta som rodden i pass A, för båda sidor samtidigt. Bandet blir tyngre mot slutet av rörelsen, där skulderbladen jobbar mest.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "seated resistance band row form",
  },
  {
    id: "latsdrag",
    name: "Latsdrag på knä med band fäst i dörren",
    group: "Pass B",
    where: "Pass B · från fas 1",
    equipment: "Gummiband, dörrankare",
    primary: ["lats"],
    secondary: ["ovre-rygg", "biceps"],
    setup:
      "Fäst bandet högt i dörren på gångjärnssidan och stäng dörren. Den ska öppnas bort från dig. Stå på knä vänd mot dörren med armarna rakt upp och lätt spänning i bandet.",
    steps: [
      "Lyft bröstet lite.",
      "Dra armbågarna ner och in mot sidorna, som om du stoppar dem i bakfickorna.",
      "Släpp upp lugnt tills armarna är raka.",
    ],
    breathing: "Andas ut när du drar ner, in när du släpper upp.",
    mistakes: [
      { wrong: "Du lutar dig långt bakåt", fix: "Överkroppen ska vara nästan rak." },
      { wrong: "Händerna drar men armbågarna står still", fix: "Tänk armbågar ner, inte händer ner." },
      { wrong: "Bandet är slitet", fix: "Kolla bandet innan du börjar. Byt om det har sprickor." },
    ],
    easier: "Flytta dig närmare dörren.",
    why: "Drar ner från ovan, som när du klättrar eller tar ner en höbal. Förbereder för hängen i fas 3.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "kneeling resistance band lat pulldown door anchor",
  },
  {
    id: "enbens-hoftlyft",
    name: "Enbens höftlyft",
    group: "Pass B",
    where: "Pass B · fas 1",
    equipment: "Matta",
    primary: ["sate"],
    secondary: ["baksida-lar", "mage"],
    setup:
      "Ligg på rygg med ena foten i golvet och knät böjt. Lyft det andra benet med böjt knä, eller sträck det rakt.",
    steps: [
      "Tryck ner hälen i golvet och lyft höften.",
      "Håll bäckenet plant, som om två glas vatten står på höftbenen.",
      "Stanna i rak linje och sänk lugnt.",
      "Gör alla reps och byt ben.",
    ],
    breathing: "Andas ut på vägen upp, in på vägen ner.",
    mistakes: [
      { wrong: "Höften tippar åt ena sidan", fix: "Lyft lägre och håll bäckenet plant." },
      { wrong: "Svank i toppen", fix: "Stanna vid rak linje." },
    ],
    easier: "Höftlyft med båda fötterna i golvet.",
    why: "Varje ben jobbar ensamt. Det jämnar ut skillnader mellan sidorna och tränar stabiliteten i bäckenet, som du behöver för att gå och hålla balansen.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "single leg glute bridge form",
  },
  {
    id: "kb-press-kna",
    name: "KB-press på ett knä",
    group: "Pass B",
    where: "Pass B · från fas 1",
    equipment: "Kettlebell, kudde under knät",
    primary: ["axlar", "triceps"],
    secondary: ["ovre-rygg", "mage", "sate"],
    setup:
      "Stå på ett knä med en kudde under. Pressar du med höger hand har du höger knä i golvet. Kettlebellen vilar vid axeln: handtaget i handen, klotet mot underarmens utsida och armbågen nära kroppen.",
    steps: [
      "Spänn sätet på knäbenets sida och magen lätt.",
      "Pressa rakt upp tills armen är rak och överarmen är nära örat.",
      "Sänk lugnt tillbaka till axeln.",
      "Gör alla reps och byt sida och knä.",
    ],
    breathing: "Andas ut när du pressar, in när du sänker.",
    mistakes: [
      { wrong: "Du svankar eller lutar dig bakåt", fix: "Spänn sätet och håll revbenen nere." },
      { wrong: "Armen går ut åt sidan", fix: "Pressa nära huvudet." },
      { wrong: "Handleden böjs bakåt", fix: "Håll handleden rak." },
    ],
    easier: "Lättare kettlebell, eller färre reps.",
    why: "Att lyfta saker över huvudet blir svårare med åren om det inte tränas. På knä måste bålen hålla emot, och du kan inte ta hjälp av benen.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "half kneeling kettlebell press form",
  },
  {
    id: "bird-dog",
    name: "Bird dog",
    group: "Pass B",
    where: "Pass B · fas 1–2",
    equipment: "Matta",
    primary: ["landrygg", "sate"],
    secondary: ["mage", "axlar"],
    setup: "Stå på alla fyra: händerna under axlarna och knäna under höfterna. Ryggen rak.",
    steps: [
      "Sträck höger arm framåt och vänster ben bakåt tills de är i linje med kroppen.",
      "Håll en sekund.",
      "För tillbaka lugnt och byt sida.",
    ],
    breathing: "Andas ut när du sträcker ut. Lugn andning hela tiden.",
    mistakes: [
      { wrong: "Höften vrider sig", fix: "Tänk dig ett glas vatten på ländryggen." },
      { wrong: "Benet lyfts för högt och ryggen svankar", fix: "Benet bara till höfthöjd." },
      { wrong: "Det går för fort", fix: "Räkna till 2 ut och 2 tillbaka." },
    ],
    easier: "Sträck bara benet, eller bara armen.",
    why: "Lär ryggen att vara stilla medan höft och axel rör sig. Det belastar ryggraden väldigt lite och skyddar ländryggen.",
    pillar: "styrka",
    sources: ["momma2022"],
    video: "bird dog exercise form",
  },

  // ───────────── Fas 2–4 ─────────────
  {
    id: "goblet-knaboj",
    name: "Goblet-knäböj till stol",
    group: "Fas 2–4",
    where: "Pass A · från fas 2, ersätter höftlyftet",
    equipment: "Kettlebell, stol",
    primary: ["framsida-lar", "sate"],
    secondary: ["insida-lar", "mage", "ovre-rygg"],
    setup:
      "Stå framför en stol med fötterna axelbrett och tårna lätt utåt. Håll kettlebellen i handtagets sidor mot bröstet, med armbågarna pekande ner.",
    steps: [
      "Skjut höften lite bakåt och böj knäna.",
      "Sätt dig lugnt mot stolen på 2–3 sekunder och nudda den lätt.",
      "Res dig genom att trycka hela foten i golvet.",
      "Stå rak i toppen och börja om.",
    ],
    breathing: "Andas in på vägen ner, ut på vägen upp.",
    mistakes: [
      { wrong: "Knäna faller inåt", fix: "Tryck ut knäna så att de pekar åt samma håll som tårna." },
      { wrong: "Hälarna lyfter", fix: "Håll vikten mitt på foten." },
      { wrong: "Du plumsar ner på stolen", fix: "Nudda den lätt, med spänningen kvar." },
      { wrong: "Rund rygg", fix: "Håll kettlebellen tätt mot bröstet och bröstet upp." },
    ],
    easier: "Högre stol, eller utan kettlebell.",
    footNote: FOOT_STANDING,
    why: "Att resa sig från en stol är en av de viktigaste rörelserna hela livet. Stående övningar belastar också skelettet i höft och rygg, vilket cykling inte gör.",
    pillar: "skelett",
    sources: ["harding2020", "olmedillas2012"],
    video: "goblet squat to box kettlebell form beginner",
  },
  {
    id: "bara-en-hand",
    name: "Bära med kettlebell i en hand",
    group: "Fas 2–4",
    where: "Pass A · från fas 2, ersätter sidoplankan",
    equipment: "Kettlebell, fri gångväg",
    primary: ["underarmar", "sidor"],
    secondary: ["axlar", "ovre-rygg", "sate"],
    setup:
      "Stå bredvid kettlebellen. Böj knäna med rak rygg och lyft den som en resväska.",
    steps: [
      "Stå rak, som om ett snöre drar dig uppåt från hjässan.",
      "Gå lugnt med vanliga steg under den tid som står i passet.",
      "Ställ ner den på samma sätt som du lyfte den: knäna böjda och rak rygg.",
      "Byt hand.",
    ],
    breathing: "Lugn andning hela tiden.",
    mistakes: [
      { wrong: "Du lutar dig åt sidan", fix: "Spänn sidan utan vikt, så att du står rakt." },
      { wrong: "Axeln hänger ner", fix: "Dra den lätt upp och bakåt." },
      { wrong: "Du håller andan", fix: "Andas lugnt i takt med stegen." },
    ],
    easier: "Lättare kettlebell, eller kortare tid.",
    footNote: FOOT_STANDING,
    why: "Grepp, bål och belastning på skelettet i en och samma övning. Det är precis vad du gör med hinkarna i stallet. Ett starkt handgrepp hänger ihop med god hälsa längre fram.",
    pillar: "styrka",
    sources: ["lopezbueno2022", "harding2020"],
    video: "suitcase carry kettlebell form",
  },
  {
    id: "kb-marklyft",
    name: "KB-marklyft",
    group: "Fas 2–4",
    where: "Pass B · från fas 2, ersätter enbens höftlyft",
    equipment: "Kettlebell",
    primary: ["sate", "baksida-lar"],
    secondary: ["landrygg", "underarmar", "framsida-lar"],
    setup:
      "Stå med fötterna höftbrett och kettlebellen mellan fötterna, i linje med fotvalven.",
    steps: [
      "Skjut höften bakåt, som när du stänger en bildörr med rumpan. Knäna böjs lite.",
      "Greppa handtaget med båda händerna och behåll ryggen rak.",
      "Spänn armarna och dra axlarna lätt ner, som om du ville böja handtaget.",
      "Res dig genom att trycka ner fötterna i golvet och föra höften framåt.",
      "Stå rak i toppen utan att luta dig bakåt. Sänk på samma sätt.",
    ],
    breathing: "Andas in innan du lyfter, ut på vägen upp. Håll aldrig andan.",
    mistakes: [
      { wrong: "Rund rygg", fix: "Gå inte lika djupt, och håll bröstet framåt." },
      { wrong: "Det blir en knäböj", fix: "Mer höft bakåt, mindre knäböjning." },
      { wrong: "Du rycker upp vikten", fix: "Spänn först, lyft sedan lugnt." },
      { wrong: "Du lutar dig bakåt i toppen", fix: "Stanna när du står rak." },
    ],
    easier: "Lättare kettlebell, eller ställ den på en låg pall.",
    footNote: FOOT_STANDING,
    why: "Lär dig lyfta saker från golvet på rätt sätt: säckar, hinkar och hundar. Tunga stående lyft ökade bentätheten i rygg och höft hos män.",
    pillar: "skelett",
    sources: ["harding2020"],
    video: "kettlebell deadlift form beginner",
  },
  {
    id: "uppkliv",
    name: "Uppkliv på låg pall",
    group: "Fas 2–4",
    where: "Pass A · från fas 3, ersätter dead bug",
    equipment: "Stadig pall eller trappsteg, 15–25 cm",
    primary: ["framsida-lar", "sate"],
    secondary: ["baksida-lar", "vader", "fotter"],
    setup: "Ställ pallen intill en vägg eller ett räcke som du kan hålla i.",
    steps: [
      "Sätt hela foten på pallen.",
      "Tryck genom hela foten och kliv upp tills du står rak.",
      "Kliv ner lugnt med det andra benet. Benet på pallen bromsar.",
      "Gör alla reps med samma ben och byt sedan.",
    ],
    breathing: "Andas ut på vägen upp, in på vägen ner.",
    mistakes: [
      { wrong: "Den bakre foten skjuter ifrån", fix: "Låt den bara följa med." },
      { wrong: "Knät faller inåt", fix: "Knät pekar mot tårna." },
      { wrong: "För hög pall", fix: "Börja lågt. Det är tempot som tränar, inte höjden." },
    ],
    easier: "Lägre pall, och håll i dig med en hand.",
    footNote: FOOT_STANDING,
    why: "Trappor, kliva upp på släpet, kliva över saker. Ett ben i taget tränar också balansen.",
    pillar: "balans",
    sources: ["colonemeric2024"],
    video: "step up exercise low box form beginner",
  },
  {
    id: "hang-dorrstang",
    name: "Häng i dörrstång",
    group: "Fas 2–4",
    where: "Pass B · från fas 3, ersätter bird dog",
    equipment: "Dörrstång",
    primary: ["underarmar", "lats"],
    secondary: ["axlar", "ovre-rygg"],
    setup:
      "Testa att stången sitter säkert genom att dra i den med händerna. I början har du fötterna kvar i golvet med böjda knän.",
    steps: [
      "Greppa stången med handflatorna framåt, axelbrett.",
      "Låt armarna ta så mycket av vikten som känns bra.",
      "Dra skulderbladen lätt nedåt så att axlarna inte kryper upp mot öronen.",
      "Häng den tid som står i passet och kliv ner lugnt.",
    ],
    breathing: "Lugn andning hela tiden.",
    mistakes: [
      { wrong: "Helt avslappnade axlar i början", fix: "Håll en lätt spänning nedåt." },
      { wrong: "Du håller andan", fix: "Räkna andetagen." },
      { wrong: "Du hoppar ner", fix: "Sätt ner fötterna och kliv ner." },
    ],
    easier: "Mer vikt på fötterna.",
    why: "Grepp och rörliga axlar. Ett starkt handgrepp hänger ihop med god hälsa längre fram.",
    pillar: "styrka",
    sources: ["lopezbueno2022"],
    video: "dead hang beginner feet assisted door pull up bar",
  },
  {
    id: "sma-hopp",
    name: "Små hopp på stället",
    group: "Fas 2–4",
    where: "Pass A och B · från fas 4, först i passet",
    equipment: "Skor, fast men inte hårt underlag",
    primary: ["vader", "fotter"],
    secondary: ["framsida-lar", "sate"],
    setup: "Stå med skor på, nära något du kan hålla i. Underlaget ska vara fast, men inte sten eller betong.",
    steps: [
      "Gör små, lätta hopp, bara några centimeter upp.",
      "Landa mjukt på framfoten och låt hälen sjunka lätt.",
      "Mjuka knän i varje landning.",
      "Gör antalet i passet och vila sedan.",
    ],
    breathing: "Lugn andning. Det här ska aldrig bli flåsigt.",
    mistakes: [
      { wrong: "Höga hopp", fix: "Små hopp räcker för skelettet." },
      { wrong: "Hårda landningar på hälarna", fix: "Landa på framfoten, tyst." },
      { wrong: "Stela knän", fix: "Fjädra i knäna." },
    ],
    easier: "Gå upp på tå och sjunk snabbt ner på hälarna i stället.",
    footNote: "Bara efter läkarens ja och när foten är bra. Avbryt direkt om foten säger ifrån.",
    why: "Stötar är den signal skelettet svarar starkast på, och korta serier räcker. Hos cyklister bevarade några minuters hopp om dagen bentätheten i höften. Övningen kommer sist hos dig på grund av hjärtat och foten.",
    pillar: "skelett",
    sources: ["hilkens2023", "harding2020"],
    video: "low pogo hops beginner soft landing",
  },

  // ───────────── Fotrehab ─────────────
  {
    id: "vadstretch",
    name: "Vadstretch mot vägg",
    group: "Fotrehab",
    where: "Fotrehab · varje dag",
    equipment: "Vägg",
    primary: ["vader"],
    secondary: ["fotter"],
    setup:
      "Stå med händerna mot väggen. Ta ett stort steg bakåt med det ben som ska stretchas.",
    steps: [
      "Håll det bakre benet rakt och hälen i golvet. Tårna pekar rakt fram.",
      "Luta dig mot väggen tills du känner en tydlig men behaglig stretch i vaden.",
      "Håll tiden och andas lugnt.",
      "Böj gärna det bakre knät lite de sista sekunderna. Då når stretchen djupare ner mot hälsenan.",
    ],
    breathing: "Långa utandningar. Släpp efter lite på varje utandning.",
    mistakes: [
      { wrong: "Hälen lyfter", fix: "Ta ett kortare steg bakåt." },
      { wrong: "Foten pekar utåt", fix: "Tårna rakt fram." },
    ],
    easier: "Mindre steg bakåt.",
    why: "Strama vader drar i hälsenan och fotsulan. Stretch lindrar.",
    pillar: "foten",
    sources: ["rathleff2014"],
    video: "wall calf stretch plantar fasciitis",
  },
  {
    id: "fotsulestretch",
    name: "Fotsulestretch",
    group: "Fotrehab",
    where: "Fotrehab · varje dag",
    equipment: "Stol",
    primary: ["fotter"],
    secondary: [],
    setup: "Sitt och lägg den ömma foten över det andra knät.",
    steps: [
      "Ta tag i tårna och dra dem bakåt mot smalbenet.",
      "Känn stretchen i fotsulan. Du kan känna efter den spända senan med andra handens tumme.",
      "Håll tiden och släpp lugnt.",
    ],
    breathing: "Lugn andning.",
    mistakes: [{ wrong: "Det gör ont", fix: "Dra mindre. Det ska kännas som en stretch, inte smärta." }],
    easier: "Dra mindre.",
    why: "Töjer senplattan under foten. Gör den gärna innan du kliver ur sängen på morgonen, när de första stegen brukar göra mest ont.",
    pillar: "foten",
    sources: ["rathleff2014"],
    video: "plantar fascia stretch seated toes pulled back",
  },
  {
    id: "rulla-fotsulan",
    name: "Rulla fotsulan",
    group: "Fotrehab",
    where: "Fotrehab · varje dag",
    equipment: "Boll eller fryst vattenflaska",
    primary: ["fotter"],
    secondary: [],
    setup: "Sitt på en stol med bollen eller flaskan under foten.",
    steps: [
      "Rulla långsamt fram och tillbaka från hälen till tårna.",
      "Lagom tryck. Det ska kännas skönt.",
      "Stanna gärna några sekunder på ömma punkter.",
    ],
    breathing: "Lugn andning.",
    mistakes: [{ wrong: "För hårt tryck", fix: "Mindre tryck. Mer är inte bättre." }],
    easier: "Mjukare boll.",
    why: "Lindrar och mjukar upp. En fryst flaska kyler samtidigt.",
    pillar: "foten",
    sources: ["rathleff2014"],
    video: "foot rolling frozen bottle plantar fasciitis",
  },
  {
    id: "tahavningar",
    name: "Långsamma tåhävningar",
    group: "Fotrehab",
    where: "Fotrehab · fas 1",
    equipment: "Vägg eller stolsrygg",
    primary: ["vader"],
    secondary: ["fotter"],
    setup: "Stå med båda fötterna höftbrett och händerna lätt mot väggen.",
    steps: [
      "Gå upp på tå på 2–3 sekunder.",
      "Stanna kort i toppen.",
      "Sänk på 2–3 sekunder.",
    ],
    breathing: "Andas ut på vägen upp.",
    mistakes: [
      { wrong: "Det går fort", fix: "Räkna sekunderna. Det långsamma är poängen." },
      { wrong: "Smärtan går över 3 av 10", fix: "Hoppa över dem i dag." },
    ],
    easier: "Mindre höjd.",
    footNote: "Bara om smärtan är högst 3 av 10.",
    why: "Stärker vaden och foten. Det förbereder för de tunga tåhävningarna i fas 2.",
    pillar: "foten",
    sources: ["rathleff2014"],
    video: "slow calf raises tempo beginner",
  },
  {
    id: "tunga-tahavningar",
    name: "Tunga tåhävningar",
    group: "Fotrehab",
    where: "Fotrehab · från fas 2, varannan dag",
    equipment: "Trappsteg eller tjock bok, handduk, ryggsäck med vikt när det blir lätt",
    primary: ["vader", "fotter"],
    secondary: [],
    setup:
      "Rulla ihop en handduk och lägg den under tårna på den ömma foten, så att tårna böjs uppåt. Stå på det benet och håll lätt i något.",
    steps: [
      "Gå upp på tå på 3 sekunder.",
      "Håll 2 sekunder i toppen.",
      "Sänk på 3 sekunder.",
      "3 set om 12, varannan dag.",
    ],
    breathing: "Andas ut på vägen upp. Håll aldrig andan.",
    mistakes: [
      { wrong: "Handduken glider undan", fix: "Rulla den hårdare, eller tejpa fast den." },
      { wrong: "Smärtan går över 3 av 10", fix: "Gör det med båda fötterna, eller vila en dag." },
    ],
    easier: "Båda fötterna samtidigt.",
    footNote: "Högst 3 av 10 i smärta, under och dagen efter.",
    why: "Handduken spänner fotsulan medan vaden jobbar. Det belastar senplattan på ett kontrollerat sätt. Det här programmet gav snabbare förbättring än stretch.",
    pillar: "foten",
    sources: ["rathleff2014", "riel2019"],
    video: "Rathleff heel raise towel under toes plantar fasciitis",
  },

  // ───────────── Rörlighet ─────────────
  {
    id: "katt-ko",
    name: "Katt och ko",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Matta",
    primary: ["landrygg", "ovre-rygg"],
    secondary: ["mage"],
    setup: "Stå på alla fyra med händerna under axlarna och knäna under höfterna.",
    steps: [
      "Andas in och svanka lätt: bröstet fram och blicken lite upp.",
      "Andas ut och runda ryggen: hakan mot bröstet och naveln upp mot ryggen.",
      "Gå lugnt fram och tillbaka i takt med andningen.",
    ],
    breathing: "In när du svankar, ut när du rundar.",
    mistakes: [{ wrong: "Rörelsen blir ryckig", fix: "Låt andningen bestämma tempot." }],
    easier: "Mindre rörelse.",
    why: "Väcker hela ryggraden, kota för kota. Bra efter en dag på cykeln eller i stallet.",
    pillar: "rorlighet",
    sources: ["ingram2024"],
    video: "cat cow stretch",
  },
  {
    id: "hoftbojarstretch",
    name: "Höftböjarstretch på ett knä",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Kudde under knät",
    primary: ["framsida-lar"],
    secondary: ["mage", "sate"],
    setup:
      "Stå på ett knä med en kudde under. Den andra foten står i golvet framför dig med knät i 90 grader.",
    steps: [
      "Spänn sätet på knäbenets sida.",
      "Skjut höften lite framåt tills du känner stretch på framsidan av höften.",
      "Håll överkroppen rak.",
      "Håll tiden och byt sida.",
    ],
    breathing: "Långa utandningar.",
    mistakes: [
      { wrong: "Du svankar i stället för att stretcha", fix: "Spänn sätet och håll revbenen nere." },
    ],
    easier: "Mindre skjut framåt.",
    why: "Höftböjarna blir korta av att sitta, och det gör cykling också. Stretchen ger en friare höft och ofta mindre stel ländrygg.",
    pillar: "rorlighet",
    sources: ["ingram2024"],
    video: "half kneeling hip flexor stretch",
  },
  {
    id: "open-book",
    name: "Open book",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Matta, gärna en kudde under huvudet",
    primary: ["ovre-rygg"],
    secondary: ["brost", "axlar"],
    setup:
      "Ligg på sidan med böjda knän ovanpå varandra och armarna raka framför dig, handflatorna mot varandra.",
    steps: [
      "Öppna den övre armen i en båge bakåt, som när en bok slås upp.",
      "Följ handen med blicken.",
      "Låt knäna ligga kvar ihop.",
      "Stäng boken lugnt och upprepa. Byt sida.",
    ],
    breathing: "Andas ut när du öppnar.",
    mistakes: [{ wrong: "Knäna glider isär", fix: "Pressa ihop dem, eller lägg en kudde mellan dem." }],
    easier: "Öppna inte lika långt.",
    why: "Ger rörlighet i bröstryggen. Det gör att du kan vrida dig, nå och se bakåt utan att ländryggen gör jobbet.",
    pillar: "rorlighet",
    sources: ["ingram2024"],
    video: "open book thoracic rotation stretch",
  },
  {
    id: "nittio-nittio",
    name: "90/90-sittning",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Matta",
    primary: ["sate"],
    secondary: ["insida-lar", "framsida-lar"],
    setup:
      "Sitt på golvet. Det främre benet ligger framför dig med knät i 90 grader. Det bakre benet ligger åt sidan, också med knät i 90 grader.",
    steps: [
      "Sitt rakt och stöd med händerna bakom dig om du behöver.",
      "Luta dig lätt framåt över det främre benet, med rak rygg.",
      "Håll tiden och byt sida.",
    ],
    breathing: "Långa utandningar.",
    mistakes: [{ wrong: "Rund rygg", fix: "Luta dig från höften, inte från ryggen." }],
    easier: "Sitt på en kudde.",
    why: "Tränar höftens vridning åt båda håll. Det behövs för att sitta på huk, sätta dig på golvet och resa dig.",
    pillar: "rorlighet",
    sources: ["ingram2024"],
    video: "90 90 hip stretch beginner",
  },
  {
    id: "barnets-position",
    name: "Barnets position",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Matta",
    primary: ["landrygg", "lats"],
    secondary: ["sate"],
    setup: "Stå på knä med knäna lite isär och stortårna mot varandra.",
    steps: [
      "Sitt bakåt mot hälarna.",
      "Sträck armarna framåt i golvet och låt pannan sjunka mot underlaget.",
      "Andas långsamt med långa utandningar.",
    ],
    breathing: "In 4 sekunder, ut 6 sekunder.",
    mistakes: [{ wrong: "Det trycker i knäna", fix: "Lägg en kudde mellan rumpan och hälarna." }],
    easier: "Kudde under pannan.",
    why: "Stretchar ryggen och avslutar rutinen i lugn. Den långa utandningen aktiverar kroppens broms.",
    pillar: "rorlighet",
    sources: ["ingram2024", "laborde2022"],
    video: "child's pose stretch",
  },
  {
    id: "res-dig-fran-golvet",
    name: "Res dig från golvet",
    group: "Rörlighet",
    where: "Rörlighet 5 min",
    equipment: "Matta, något stadigt intill",
    primary: ["framsida-lar", "sate"],
    secondary: ["mage", "axlar"],
    setup: "Sitt på golvet, på vilket sätt du vill.",
    steps: [
      "Res dig upp i lugn takt.",
      "Använd händer eller knän så mycket du behöver.",
      "Sätt dig ner igen lika lugnt.",
      "Gör det 3 gånger. Prova ett nytt sätt någon gång.",
    ],
    breathing: "Lugn andning. Det här är inte ett test.",
    mistakes: [{ wrong: "Du stressar", fix: "Lugnt och kontrollerat är hela poängen." }],
    easier: "Använd en stol eller soffan som stöd.",
    why: "Att kunna ta sig ner på golvet och upp igen är en av de viktigaste vardagsförmågorna längre fram. Den tränas genom att den görs.",
    pillar: "balans",
    sources: ["araujo2022"],
    video: "how to get up from the floor easily",
  },

  // ───────────── Balans och bär ─────────────
  {
    id: "balans-ett-ben",
    name: "Balans på ett ben",
    group: "Balans och bär",
    where: "Varje dag, när du borstar tänderna",
    equipment: "Handfatet att hålla i vid behov",
    primary: ["fotter", "sate"],
    secondary: ["vader", "sidor"],
    setup: "Stå vid handfatet med handen nära kanten. Skor eller tofflor på om fotsulan är öm.",
    steps: [
      "Lyft ena foten en bit från golvet.",
      "Stå på benet medan du borstar. Byt ben halvvägs, så blir det cirka 1 minut per ben.",
      "Tappar du balansen: sätt ner foten och fortsätt. Det är så balansen tränas.",
      "När det känns stabilt, gör det svårare ett steg i taget: blunda 5 sekunder, vrid sedan huvudet långsamt, och stå till sist på en vikt handduk.",
    ],
    breathing: "Lugn andning.",
    mistakes: [{ wrong: "Du låser knät helt", fix: "Mjukt knä." }],
    easier: "Låt tårna på den lyfta foten nudda golvet.",
    footNote: "Skor eller tofflor på om fotsulan är öm.",
    why: "Balans försvinner om den inte används. Några minuter om dagen när du ändå står still räcker för att hålla den vid liv.",
    pillar: "balans",
    sources: ["araujo2022", "blodgett2022", "colonemeric2024"],
    video: "single leg balance exercise progression",
  },
  {
    id: "bara-i-stallet",
    name: "Bära i stallet",
    group: "Balans och bär",
    where: "När du ändå gör stallet",
    equipment: "Två vattenhinkar eller foderhinkar",
    primary: ["underarmar", "sidor"],
    secondary: ["axlar", "ovre-rygg", "sate", "framsida-lar"],
    setup: "En hink i varje hand, ungefär lika tunga.",
    steps: [
      "Lyft hinkarna med böjda knän och rak rygg.",
      "Stå rak med axlarna lätt bakåt.",
      "Gå med lugna steg.",
      "Ställ ner dem på samma sätt som du lyfte dem.",
    ],
    breathing: "Lugn andning hela vägen.",
    mistakes: [
      { wrong: "Axlarna hänger framåt", fix: "Bröstet upp och axlarna lätt bakåt." },
      { wrong: "Du lyfter med rund rygg", fix: "Böj knäna." },
    ],
    easier: "Mindre vatten i hinkarna.",
    footNote: "Är det halt? Hellre två korta vändor än en lång.",
    why: "Grepp, bål och skelett, utan någon extra tid. Det räknas som träning.",
    pillar: "styrka",
    sources: ["lopezbueno2022", "harding2020"],
    video: "farmers carry form",
  },
];

export const guideGroups: GuideGroup[] = ["Pass A", "Pass B", "Fas 2–4", "Fotrehab", "Rörlighet", "Balans och bär"];

export function guideById(id: string): ExerciseGuide | undefined {
  return exerciseGuides.find((g) => g.id === id);
}

/** Steg i fotrehaben och rörlighetsrutinen (RehabStep.title) → guide. */
export const routineStepGuide: Record<string, string> = {
  "Vadstretch mot vägg": "vadstretch",
  Fotsulestretch: "fotsulestretch",
  "Rulla fotsulan": "rulla-fotsulan",
  "Långsamma tåhävningar": "tahavningar",
  "Tunga tåhävningar": "tunga-tahavningar",
  "Katt och ko": "katt-ko",
  "Höftböjarstretch på ett knä": "hoftbojarstretch",
  "Open book": "open-book",
  "90/90-sittning": "nittio-nittio",
  "Barnets position": "barnets-position",
  "Res dig från golvet": "res-dig-fran-golvet",
};
