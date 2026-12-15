/**
 * Förra veckan i korthet. Fasta regler, ingen AI: allt räknas ut i telefonen.
 * Högst två saker som gick bra och en enda sak att fokusera på den här veckan.
 * Det som gick sämre nämns aldrig som ett misslyckande. Det blir veckans fokus i stället.
 * I Lugnt läge finns inga mätvärden i texten, bara ord.
 * Filen ligger i appen som src/lib/week-summary.ts.
 */
import { addDays, format } from "date-fns";
import { sv } from "date-fns/locale";

import { MOBILITY_WEEKLY_GOAL } from "./content";
import { todayKey, weekStart } from "./logic";
import { weeklyTarget } from "./schedule";
import type { AppData, DayLog } from "./storage";

export type SummaryData = Pick<AppData, "days" | "workouts" | "shifts" | "mobilityLogs">;

export interface WeekSummary {
  /** "7–13 december" */
  range: string;
  /** En eller två rader om det som gick bra. */
  wins: string[];
  /** En enda mening om vad som är värt att fokusera på den här veckan. */
  focus: string;
}

/** Rubriken ovanför fokusraden i kortet. */
export const weekFocusLabel = "Fokus den här veckan";

/** Visas när förra veckan har för lite loggat för en sammanfattning. */
export const weekSummaryEmpty =
  "Varje måndag sammanfattas förra veckan här, när du har loggat minst tre dagar.";

/** Minsta antal dagar med något loggat för att sammanfatta veckan. */
const MIN_DAYS = 3;
/** Målet för de första 12 veckorna: minst 6 t 45 min i snitt. */
const SLEEP_GOAL = 6.75;
/** "De flesta dagar." */
const MOST_DAYS = 5;

interface WeekStats {
  loggedDays: number;
  /** Snitt i timmar, eller null med färre än 3 loggade nätter. */
  sleep: number | null;
  /** Snitt i kg, eller null med färre än 2 vägningar. */
  weight: number | null;
  strength: number;
  strengthTarget: number;
  mobility: number;
  calm: number;
  kitchen: number;
  foot: number;
  balance: number;
}

function hasData(d: DayLog): boolean {
  return (
    Object.values(d.checks).some((v) => v === true) ||
    d.sleepHours !== null ||
    d.weight !== null ||
    d.mood !== null ||
    d.anxiety !== null ||
    d.energy !== null ||
    d.calmMinutes > 0
  );
}

function mean(values: number[], min: number): number | null {
  return values.length >= min ? values.reduce((s, v) => s + v, 0) / values.length : null;
}

function weekStats(data: SummaryData, monday: Date): WeekStats {
  const keys = Array.from({ length: 7 }, (_, i) => todayKey(addDays(monday, i)));
  const inWeek = new Set(keys);
  const days = keys.flatMap((k) => {
    const d = data.days[k];
    return d === undefined ? [] : [d];
  });
  const workoutKeys = data.workouts.map((w) => todayKey(new Date(w.at))).filter((k) => inWeek.has(k));
  const count = (test: (d: DayLog) => boolean) => days.filter(test).length;
  return {
    loggedDays: keys.filter((k) => {
      const d = data.days[k];
      return (d !== undefined && hasData(d)) || workoutKeys.includes(k);
    }).length,
    sleep: mean(days.flatMap((d) => (d.sleepHours === null ? [] : [d.sleepHours])), 3),
    weight: mean(days.flatMap((d) => (d.weight === null ? [] : [d.weight])), 2),
    strength: workoutKeys.length,
    strengthTarget: weeklyTarget(data.shifts, monday),
    mobility: new Set(data.mobilityLogs.filter((k) => inWeek.has(k))).size,
    calm: count((d) => d.calmMinutes >= 5 || d.checks["calm"] === true),
    kitchen: count((d) => d.checks["kitchen"] === true),
    foot: count((d) => d.checks["footrehab"] === true),
    balance: count((d) => d.checks["balance-am"] === true || d.checks["balance-pm"] === true),
  };
}

/** 7.1667 → "7 t 10 min" */
function hoursText(hours: number): string {
  let h = Math.floor(hours);
  let m = Math.round((hours - h) * 60);
  if (m === 60) {
    h += 1;
    m = 0;
  }
  return m === 0 ? `${h} t` : `${h} t ${m} min`;
}

/** 2 → "två". Siffror över tre skrivs som siffror. */
function countWord(n: number): string {
  return n === 2 ? "två" : n === 3 ? "tre" : String(n);
}

function kgText(kg: number): string {
  return kg.toLocaleString("sv-SE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** "7–13 december", or "30 november – 6 december" across a month. */
function rangeText(monday: Date): string {
  const sunday = addDays(monday, 6);
  return monday.getMonth() === sunday.getMonth()
    ? `${format(monday, "d")}–${format(sunday, "d MMMM", { locale: sv })}`
    : `${format(monday, "d MMMM", { locale: sv })} – ${format(sunday, "d MMMM", { locale: sv })}`;
}

function winsFor(cur: WeekStats, prev: WeekStats, calm: boolean): string[] {
  const wins: string[] = [];
  const add = (ok: boolean, text: string, calmText: string) => {
    if (ok) wins.push(calm ? calmText : text);
  };

  const strengthDone = cur.strengthTarget > 0 && cur.strength >= cur.strengthTarget;
  if (cur.strengthTarget === 1) {
    add(strengthDone, "Veckans styrkepass blev av.", "Veckans styrkepass blev av.");
  } else if (cur.strengthTarget === 2) {
    add(strengthDone, "Båda styrkepassen blev av.", "Båda styrkepassen blev av.");
  } else {
    add(strengthDone, `Alla ${countWord(cur.strengthTarget)} styrkepass blev av.`, "Alla styrkepass blev av.");
  }

  if (cur.sleep !== null) {
    const moreMinutes = prev.sleep === null ? 0 : Math.round((cur.sleep - prev.sleep) * 60);
    if (cur.sleep >= 7) {
      add(true, `Sömn: ${hoursText(cur.sleep)} per natt i snitt.`, "Du fick bra med sömn.");
    } else {
      add(moreMinutes >= 15, `Sömn: ${moreMinutes} min mer per natt än veckan innan.`, "Du sov mer än veckan innan.");
    }
  }

  if (cur.weight !== null && prev.weight !== null) {
    const down = prev.weight - cur.weight;
    add(down >= 0.2, `Vikten: ${kgText(down)} kg lägre i snitt än veckan innan.`, "Vikten gick åt rätt håll.");
  }

  add(cur.calm >= MOST_DAYS, `En lugn stund ${cur.calm} av 7 dagar.`, "En lugn stund de flesta dagar.");
  add(cur.kitchen >= MOST_DAYS, `Köket stängt ${cur.kitchen} av 7 kvällar.`, "Köket stängt de flesta kvällar.");
  add(cur.mobility >= MOBILITY_WEEKLY_GOAL, `Rörlighet ${cur.mobility} gånger.`, "Rörligheten blev av.");
  add(cur.foot >= MOST_DAYS, `Fotrehab ${cur.foot} av 7 dagar.`, "Fotrehab de flesta dagar.");
  add(cur.balance >= MOST_DAYS, `Balans ${cur.balance} av 7 dagar.`, "Balans de flesta dagar.");

  if (wins.length > 0) return wins.slice(0, 2);
  return [
    calm
      ? "Du var här och loggade. Det är grunden för allt annat."
      : `Du loggade ${cur.loggedDays} av 7 dagar. Det är grunden för allt annat.`,
  ];
}

function focusFor(cur: WeekStats, calm: boolean): string {
  if (cur.sleep !== null && cur.sleep < SLEEP_GOAL) {
    return "Gå och lägg dig 15 minuter tidigare tre kvällar.";
  }
  if (cur.strength < cur.strengthTarget) {
    if (cur.strengthTarget === 1) return "Bestäm redan i dag vilken dag du kör passet.";
    return calm
      ? "Bestäm redan i dag vilka dagar du kör pass."
      : `Bestäm redan i dag vilka ${countWord(cur.strengthTarget)} dagar du kör pass.`;
  }
  if (cur.kitchen < MOST_DAYS) {
    return "Borsta tänderna direkt efter middagen. Då stänger köket av sig självt.";
  }
  if (cur.calm < MOST_DAYS) return "Andning 4–6 i 5 minuter när du har lagt dig.";
  if (cur.mobility < MOBILITY_WEEKLY_GOAL) return "Rörlighet 5 minuter, två dagar utan styrkepass.";
  if (cur.foot < MOST_DAYS) return "Gör fotrehaben medan kaffet blir klart.";
  if (cur.balance < MOST_DAYS) return "Stå på ett ben varje gång du borstar tänderna.";
  return "Samma sak igen. Det är så vanor byggs.";
}

/** Förra veckan (måndag–söndag) jämfört med veckan före. null om för lite är loggat. */
export function lastWeekSummary(data: SummaryData, now: Date = new Date(), calm = false): WeekSummary | null {
  const monday = addDays(weekStart(now), -7);
  const cur = weekStats(data, monday);
  if (cur.loggedDays < MIN_DAYS) return null;
  const prev = weekStats(data, addDays(monday, -7));
  return { range: rangeText(monday), wins: winsFor(cur, prev, calm), focus: focusFor(cur, calm) };
}
