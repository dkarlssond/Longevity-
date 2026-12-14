/**
 * Kontrollerar innehållet i content/ och skriver docs/KUNSKAP.md, docs/OVNINGAR.md och docs/TILLSKOTT.md.
 * Kör: bash scripts/build-docs.sh
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { SOURCES, type SourceId } from "../content/sources";
import {
  badDaySources,
  badDayText,
  caffeineTimeline,
  caffeineTimelineSources,
  checklistPillar,
  ifNotIntro,
  knowledgeIntro,
  pillarGroups,
  pillars,
  pillarSources,
  relativeVsAbsolute,
  strengthInfo,
  systemLoop,
  type IconArray,
} from "../content/knowledge";
import {
  exerciseGuides,
  guideGroups,
  guideSafety,
  muscleNames,
  routineStepGuide,
  videoUrl,
} from "../content/exercise-guides";
import {
  supplementGroups,
  supplements,
  supplementsDoctorNote,
  supplementsIntro,
  supplementsForMonth,
} from "../content/supplements";

const root = process.cwd();
const problems: string[] = [];

// ── Kontroller ──
const appExerciseIds = [
  "kb-golvpress", "enarmsrodd", "hoftlyft-kb", "dead-bug", "sidoplanka",
  "armhavningar-soffa", "sittande-rodd", "latsdrag", "enbens-hoftlyft", "kb-press-kna", "bird-dog",
  "goblet-knaboj", "bara-en-hand", "kb-marklyft", "uppkliv", "hang-dorrstang", "sma-hopp",
];
const guideIds = new Set(exerciseGuides.map((g) => g.id));
for (const id of appExerciseIds) if (!guideIds.has(id)) problems.push(`Övning utan guide: ${id}`);
if (guideIds.size !== exerciseGuides.length) problems.push("Dubbla guide-id");
for (const [title, id] of Object.entries(routineStepGuide))
  if (!guideIds.has(id)) problems.push(`Rutinsteg "${title}" pekar på okänd guide ${id}`);
const pillarIds = new Set(pillars.map((p) => p.id));
for (const p of pillars) {
  for (const r of p.related) if (!pillarIds.has(r)) problems.push(`${p.id}: okänd relaterad ${r}`);
  if (p.chain.length < 3) problems.push(`${p.id}: kedjan är för kort`);
  if (p.evidence.length === 0) problems.push(`${p.id}: saknar evidens`);
  if (p.ifNot.length === 0) problems.push(`${p.id}: saknar "om du låter bli"`);
  for (const a of [p.iconArray, p.ifNotArray].filter(Boolean) as IconArray[])
    for (const g of a.groups) if (g.count > a.of) problems.push(`${p.id}: prickdiagram över ${a.of}`);
  if (p.curve) {
    const xs = p.curve.points.map(([x]) => x);
    if (xs.some((x, i) => i > 0 && x <= xs[i - 1])) problems.push(`${p.id}: kurvans x stiger inte`);
  }
}
for (const g of exerciseGuides) {
  if (!pillarIds.has(g.pillar)) problems.push(`${g.id}: okänd pelare ${g.pillar}`);
  if (g.steps.length < 2) problems.push(`${g.id}: för få steg`);
  if (g.primary.length === 0) problems.push(`${g.id}: saknar muskler`);
}
for (const id of Object.values(checklistPillar)) if (!pillarIds.has(id)) problems.push(`Checklista → okänd ${id}`);
if (new Set(supplements.map((s) => s.id)).size !== supplements.length) problems.push("Dubbla tillskotts-id");
for (const s of supplements) {
  if (s.evidence.length === 0) problems.push(`${s.id}: saknar evidens`);
  if (!supplementGroups.includes(s.group)) problems.push(`${s.id}: okänd grupp`);
  if (s.months?.some((m) => m < 1 || m > 12)) problems.push(`${s.id}: ogiltig månad`);
}
if (supplementsForMonth(["b12", "d"], 7).map((s) => s.id).join() !== "b12") problems.push("D-vitamin ska inte visas i juli");
if (supplementsForMonth(["b12", "d", "jod"], 1).map((s) => s.id).join() !== "b12,d") problems.push("Fel tillskott i januari");
const unused = (Object.keys(SOURCES) as SourceId[]).filter(
  (id) =>
    !pillars.some((p) => pillarSources(p).includes(id)) &&
    !exerciseGuides.some((g) => g.sources.includes(id)) &&
    !supplements.some((x) => x.evidence.some((e) => e.sources.includes(id))) &&
    !systemLoop.sources.includes(id) &&
    !badDaySources.includes(id) &&
    !caffeineTimelineSources.includes(id),
);
if (unused.length) problems.push(`Oanvända källor: ${unused.join(", ")}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

// ── Gemensamt ──
const order: SourceId[] = [];
const ref = (ids: SourceId[]) =>
  ids
    .map((id) => {
      if (!order.includes(id)) order.push(id);
      return `[${order.indexOf(id) + 1}]`;
    })
    .join("");
const dots = (n: 1 | 2 | 3) => "●".repeat(n) + "○".repeat(3 - n);
const refList = () =>
  order
    .map((id, i) => {
      const s = SOURCES[id];
      return `${i + 1}. [${s.title}](${s.url}) (${s.authors}, ${s.year}, ${s.journal})`;
    })
    .join("\n");
const iconArray = (a: IconArray) => {
  const rows = a.groups.map((g) => {
    const filled = "●".repeat(g.count);
    const empty = "○".repeat(a.of - g.count);
    const line = (filled + empty).replace(/(.{10})/g, "$1 ").trim();
    return `| ${g.label} | \`${line}\` | **${g.count} av ${a.of}** |`;
  });
  return [`**${a.title}** ${ref(a.sources)}`, "", "| | | |", "|---|---|---|", ...rows, "", `*${a.caption}*`].join("\n");
};

// ── KUNSKAP.md ──
const k: string[] = [];
k.push("# Kunskap: varför varje vana fungerar");
k.push("");
k.push("*För Daniel, 2026-12-14. Samma innehåll finns i appen under Kunskap. Källfilen är [content/knowledge.ts](../content/knowledge.ts).*");
k.push("");
k.push(`> ${knowledgeIntro}`);
k.push("");
k.push("---");
k.push("");
k.push("## Så läser du det här");
k.push("");
k.push("Varje område har samma upplägg, i samma ordning:");
k.push("");
k.push("| Del | Vad den svarar på |");
k.push("|---|---|");
k.push("| **Kort** | Vanan i en mening |");
k.push("| **Kedjan** | Vad som händer i kroppen, steg för steg |");
k.push("| **Forskningen** | Vad studierna visar, med styrka och källa |");
k.push("| **Minsta dos** | Hur lite som räcker för det mesta av effekten |");
k.push("| **Du** | Var du ligger i dag |");
k.push("| **Om du låter bli** | Vad som händer i snitt, på dagar, månader och år |");
k.push("| **Går det att vända?** | Hur snabbt och hur mycket |");
k.push("");
k.push("**Hur starkt stödet är:**");
k.push("");
k.push("| Styrka | Betyder |");
k.push("|---|---|");
for (const n of [3, 2, 1] as const) k.push(`| ${dots(n)} ${strengthInfo[n].label} | ${strengthInfo[n].text} |`);
k.push("");
k.push(`**Relativ och absolut risk:** ${relativeVsAbsolute}`);
k.push("");
k.push(`**En dålig dag:** ${badDayText} ${ref(badDaySources)}`);
k.push("");
k.push("---");
k.push("");
k.push(`## ${systemLoop.title}`);
k.push("");
k.push(`${systemLoop.intro} ${ref(systemLoop.sources)}`);
k.push("");
const loop = (steps: { text: string }[]) =>
  ["```", ...steps.map((s, i) => `${i === 0 ? "┌→" : "│ "} ${s.text}${i < steps.length - 1 ? "\n│      ↓" : "\n└──────┘ (och runt igen)"}`), "```"].join("\n");
k.push(`**${systemLoop.down.label}**`);
k.push("");
k.push(loop(systemLoop.down.steps));
k.push("");
k.push(`**${systemLoop.up.label}**`);
k.push("");
k.push(loop(systemLoop.up.steps));
k.push("");
k.push("---");
k.push("");
k.push("## Översikt");
k.push("");
k.push("| Område | Kort | Starkaste stöd |");
k.push("|---|---|---|");
for (const p of pillars) {
  const best = Math.max(...p.evidence.map((e) => e.strength)) as 1 | 2 | 3;
  k.push(`| [${p.title}](#${p.id}) | ${p.short} | ${dots(best)} |`);
}
k.push("");

let n = 0;
for (const group of pillarGroups) {
  k.push("---");
  k.push("");
  k.push(`# ${group}`);
  k.push("");
  for (const p of pillars.filter((x) => x.group === group)) {
    n++;
    k.push(`<a id="${p.id}"></a>`);
    k.push("");
    k.push(`## ${n}. ${p.title}`);
    k.push("");
    k.push(`**Kort:** ${p.short}`);
    k.push("");
    k.push("**Kedjan**");
    k.push("");
    k.push("```");
    k.push(p.chain.join("\n   ↓\n"));
    k.push("```");
    k.push("");
    k.push("**Forskningen**");
    k.push("");
    k.push("| Stöd | Vad studierna visar |");
    k.push("|---|---|");
    for (const e of p.evidence) k.push(`| ${dots(e.strength)} | ${e.text} ${ref(e.sources)} |`);
    k.push("");
    if (p.curve) {
      k.push(
        `**Kurvan:** nyttan stiger med *${p.curve.xLabel.toLowerCase()}* och planar sedan ut.` +
          (p.curve.zone ? ` ${p.curve.zone.label}: ${p.curve.zone.from}–${p.curve.zone.to}.` : "") +
          (p.curve.marker ? ` ${p.curve.marker.label}: ${p.curve.marker.x}.` : "") +
          ` ${ref(p.curve.sources)}`,
      );
      k.push("");
    }
    if (p.id === "koffein") {
      k.push("**Senast före sängdags:**");
      k.push("");
      k.push("| Dos | Senast | Om du lägger dig 22:30 |");
      k.push("|---|---|---|");
      for (const t of caffeineTimeline) {
        const mins = 22 * 60 + 30 - Math.round(t.hoursBeforeBed * 60);
        const hh = String(Math.floor(mins / 60)).padStart(2, "0");
        const mm = String(mins % 60).padStart(2, "0");
        k.push(`| ${t.label} | ${String(t.hoursBeforeBed).replace(".", ",")} h före | kl ${hh}:${mm} |`);
      }
      k.push("");
      k.push(`*Källa: ${ref(caffeineTimelineSources)}*`);
      k.push("");
    }
    if (p.iconArray) {
      k.push(iconArray(p.iconArray));
      k.push("");
    }
    k.push(`**Minsta dos:** ${p.dose}`);
    k.push("");
    k.push(`**Du:** ${p.you}`);
    k.push("");
    k.push("**Om du låter bli**");
    k.push("");
    k.push(`*${ifNotIntro}*`);
    k.push("");
    k.push("| När | Vad som händer i snitt |");
    k.push("|---|---|");
    for (const h of p.ifNot) k.push(`| ${h.when} | ${h.text} ${ref(h.sources)} |`);
    k.push("");
    if (p.ifNotArray) {
      k.push(iconArray(p.ifNotArray));
      k.push("");
    }
    k.push(`**Går det att vända?** ${p.reversible}`);
    k.push("");
    k.push(`*Hänger ihop med: ${p.related.map((r) => `[${pillars.find((x) => x.id === r)!.title}](#${r})`).join(", ")}*`);
    k.push("");
  }
}
k.push("---");
k.push("");
k.push("## Ärligt om forskningen");
k.push("");
k.push("- **Experiment** (●●●) visar orsak. Det gäller till exempel att sömnbrist ökar hur mycket man äter, att viktnedgång sänker blodtrycket, att livsstilsförändring förebygger diabetes och att KBT via internet fungerar.");
k.push("- **Befolkningsstudier** (●●○) visar samband. Det gäller nästan alla siffror om livslängd. De som sover, rör sig och äter bra skiljer sig också på andra sätt, och studierna kan inte helt räkna bort det.");
k.push("- **Siffrorna i studierna är snitt för stora grupper.** Du kan ligga bättre eller sämre till än snittet, och appen gör inga prognoser för dig.");
k.push("- Några siffror i dokumentet är egna avrundningar från studierna, till exempel \"ungefär 3 av 7\" som räknats fram ur måttet NNT 2,34.");
k.push("");
k.push("## Källor");
k.push("");
k.push(refList());
k.push("");

// ── OVNINGAR.md ──
const kunskapOrder = [...order];
order.length = 0;
const o: string[] = [];
o.push("# Övningarna: så gör du");
o.push("");
o.push("*För Daniel, 2026-12-14. Samma guider finns i appen: under Träna och via \"Så gör du\" på varje övning i passet. Källfilen är [content/exercise-guides.ts](../content/exercise-guides.ts).*");
o.push("");
o.push(`> **Alltid:** ${guideSafety}`);
o.push("");
o.push("Varje guide har samma upplägg: **Start → Steg → Andning → Vanliga misstag → Lättare → Varför**. Videolänken öppnar en sökning på YouTube. Välj en video från en fysioterapeut eller tränare, och följ stegen här om något skiljer sig.");
o.push("");
o.push("## Innehåll");
o.push("");
for (const group of guideGroups) {
  o.push(`- **${group}:** ${exerciseGuides.filter((g) => g.group === group).map((g) => `[${g.name}](#${g.id})`).join(" · ")}`);
}
o.push("");
for (const group of guideGroups) {
  o.push("---");
  o.push("");
  o.push(`# ${group}`);
  o.push("");
  for (const g of exerciseGuides.filter((x) => x.group === group)) {
    o.push(`<a id="${g.id}"></a>`);
    o.push("");
    o.push(`## ${g.name}`);
    o.push("");
    o.push(`*${g.where} · ${g.equipment}*`);
    o.push("");
    o.push(
      `**Känn det i:** ${g.primary.map((m) => `**${muscleNames[m]}**`).join(", ")}` +
        (g.secondary.length ? `, ${g.secondary.map((m) => muscleNames[m].toLowerCase()).join(", ")}` : ""),
    );
    o.push("");
    o.push(`**Start:** ${g.setup}`);
    o.push("");
    g.steps.forEach((s, i) => o.push(`${i + 1}. ${s}`));
    o.push("");
    o.push(`**Andning:** ${g.breathing}`);
    o.push("");
    o.push("| ✗ Vanligt misstag | ✓ Gör så här |");
    o.push("|---|---|");
    for (const m of g.mistakes) o.push(`| ${m.wrong} | ${m.fix} |`);
    o.push("");
    o.push(`**Lättare:** ${g.easier}`);
    o.push("");
    if (g.footNote) {
      o.push(`**Foten:** ${g.footNote}`);
      o.push("");
    }
    o.push(`**Varför:** ${g.why} ${ref(g.sources)}`);
    o.push("");
    o.push(`**Video:** [Sök "${g.video}" på YouTube](${videoUrl(g.video)})`);
    o.push("");
  }
}
o.push("---");
o.push("");
o.push("## Källor");
o.push("");
o.push(refList());
o.push("");

// ── TILLSKOTT.md ──
const ovningarCount = order.length;
order.length = 0;
const t: string[] = [];
t.push("# Tillskott: vad du ska ta och varför");
t.push("");
t.push("*För Daniel, 2026-12-14. Samma innehåll finns i appen under Mat → Tillskott. Källfilen är [content/supplements.ts](../content/supplements.ts).*");
t.push("");
t.push(`> ${supplementsIntro}`);
t.push("");
t.push("## Översikt");
t.push("");
t.push("| | Dos | När |");
t.push("|---|---|---|");
for (const group of supplementGroups) {
  t.push(`| **${group}** | | |`);
  for (const s of supplements.filter((x) => x.group === group)) t.push(`| [${s.name}](#${s.id}) | ${s.dose} | ${s.when} |`);
}
t.push("");
t.push(`**Läkaren och blodprovet:** ${supplementsDoctorNote}`);
t.push("");
for (const group of supplementGroups) {
  t.push("---");
  t.push("");
  t.push(`# ${group}`);
  t.push("");
  for (const s of supplements.filter((x) => x.group === group)) {
    t.push(`<a id="${s.id}"></a>`);
    t.push("");
    t.push(`## ${s.name}`);
    t.push("");
    t.push(`**${s.dose}** · ${s.when}`);
    t.push("");
    t.push(`**Kort:** ${s.short}`);
    t.push("");
    t.push(`**Varför:** ${s.why}`);
    t.push("");
    t.push("| Stöd | Vad studierna visar |");
    t.push("|---|---|");
    for (const e of s.evidence) t.push(`| ${dots(e.strength)} | ${e.text} ${ref(e.sources)} |`);
    t.push("");
    if (s.caution) {
      t.push(`**Tänk på:** ${s.caution}`);
      t.push("");
    }
    t.push(`**I praktiken:** ${s.practical}`);
    t.push("");
  }
}
t.push("---");
t.push("");
t.push("## Källor");
t.push("");
t.push(refList());
t.push("");

writeFileSync(join(root, "docs", "KUNSKAP.md"), k.join("\n"));
writeFileSync(join(root, "docs", "OVNINGAR.md"), o.join("\n"));
writeFileSync(join(root, "docs", "TILLSKOTT.md"), t.join("\n"));
console.log(
  `OK: ${pillars.length} områden, ${exerciseGuides.length} guider, ${supplements.length} tillskott, ` +
    `${kunskapOrder.length} + ${ovningarCount} + ${order.length} källor citerade.`,
);
