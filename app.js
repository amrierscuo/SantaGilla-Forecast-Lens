"use strict";

const DATA = window.__SANTA_GILLA_PUBLIC_DATA__;
const $ = (id) => document.getElementById(id);

const TEXT = {
  en: {
    headline: "Santa Gilla had {a} heatwave-like days in {p}. In {q} it had {b}.",
    intro: "Water temperature of a coastal lagoon near Cagliari, Sardinia. A model rebuilt it from weather data: these are estimates, not measurements.",
    calendar: "Heatwave-like days, 1995-2024. Arrow keys change day and year.",
    kHot: "Heatwave-like day", kWarm: "Other day above the heat threshold", kCell: "Other day",
    countNote: "This calendar is most reliable in summer. Two test models find 113 and 128 spells instead of 54, mostly because they add spells outside summer, so some may be missing here.",
    count: "days", water: "Water", normal: "Normal", threshold: "Heat threshold", state: "Day",
    isHot: "Heatwave-like", isWarm: "Above threshold", isCell: "Below threshold", isNone: "Not classified",
    prev: "Previous year", next: "Next year",
    year: "Water temperature in {y}",
    heatNote: "The threshold is warmer than 90% of the same time of year in 1982-2011 (11-day window, smoothed over 31 days). A heatwave-like spell needs at least 5 days in a row above it. Two spells less than 3 days apart count as one (Hobday et al., 2016).",
    oldTitle: "The last forecast is from {d}", newTitle: "Forecast for the next 14 days",
    oldIntro: "The model has not been run since, so this is not today's water.", newIntro: "Run on {d}.",
    forecast: "Forecast by day. Left and right arrows change the day.",
    base: "Base model", combined: "Combined models", sea: "Open sea", satellite: "Open sea, satellite",
    forecastNote: "The shaded band is the 90% range of the base model. Open circles mark days whose weather is outside the conditions the model was built on: read those days with extra caution. The open sea outside the lagoon is there for contrast: it cannot confirm the lagoon forecast.",
    domain: "Model range", domainOut: "Outside", domainIn: "Inside",
    live: "Read the open sea now", loading: "Reading…", liveFail: "The public service is not answering.",
    liveSea: "{v} today (Copernicus model)", liveSat: "{v} on {d} (satellite)",
    errorTitle: "The lagoon forecast is usually off by about {v}",
    errorIntro: "Typical error (RMSE, °C) by how many days ahead the forecast looks.",
    ahead: "Days ahead", lagoon: "Lagoon water",
    eFull: "All test days", eObserved: "Observed days", eRolling: "Built day by day", days: "{n} days", daysRange: "{a}-{b} days",
    airForecast: "Air, original forecast", airCorrected: "Air, with our correction",
    errorNote: "The three lagoon tests follow different rules, so they do not rank the models. On air temperature our correction makes the error larger at every distance.",
    articleTitle: "Numbers from the article",
    article: [["Valid observations", "609", "71 sampling sites, 64 separate dates"], ["Base model error", "1.554 °C", "RMSE, tested on unseen dates. Mean error 1.274 °C"], ["Heatwave-like spells, 1995-2024", "54", "485 days, 8.98 days each on average"], ["Spells with two test models", "113, 128", "Most of the extra ones are outside summer"], ["Spells per year", "0.93 → 2.67", "Average 1995-2009 → 2010-2024"], ["Spell days per year", "7.33 → 25.00", "Average 1995-2009 → 2010-2024"], ["Observed days inside a spell", "5", "In 3 spells"], ["Spell days outside the model's range", "23.5%", "Conditions the model had not seen, so less certain"], ["Days rebuilt", "22,330", "1964-2025. This page shows the 10,958 days of 1995-2024"]],
    articleNote: "These results are fixed. They do not change when the forecast is updated.",
    modelsTitle: "Best model at each distance", mObserved: "Observed days", mRolling: "Built day by day",
    sourcesTitle: "Sources and dates", file: "Data file", until: "Data until {d}",
    footer: "Scientific prototype. Not for navigation or health alerts.", code: "Code", policy: "Data policy"
  },
  it: {
    headline: "Nel {p} Santa Gilla ha avuto {a} giorni simili a ondate di calore. Nel {q} ne ha avuti {b}.",
    intro: "Temperatura dell'acqua di una laguna costiera vicino a Cagliari. Un modello l'ha ricostruita dai dati meteo: sono stime, non misure.",
    calendar: "Giorni simili a ondate di calore, 1995-2024. Le frecce cambiano giorno e anno.",
    kHot: "Giorno simile a ondata di calore", kWarm: "Altro giorno sopra la soglia di calore", kCell: "Altro giorno",
    countNote: "Questo calendario è più affidabile in estate. Due modelli di prova trovano 113 e 128 ondate invece di 54, soprattutto perché ne aggiungono fuori dall'estate: qui alcune potrebbero mancare.",
    count: "giorni", water: "Acqua", normal: "Normale", threshold: "Soglia di calore", state: "Giorno",
    isHot: "Simile a ondata", isWarm: "Sopra la soglia", isCell: "Sotto la soglia", isNone: "Non classificato",
    prev: "Anno precedente", next: "Anno successivo",
    year: "Temperatura dell'acqua nel {y}",
    heatNote: "La soglia è più calda del 90% dello stesso periodo dell'anno nel 1982-2011 (finestra di 11 giorni, lisciata su 31). Un'ondata richiede almeno 5 giorni di fila sopra la soglia. Due ondate distanti meno di 3 giorni contano come una (Hobday et al., 2016).",
    oldTitle: "L'ultima previsione è del {d}", newTitle: "Previsione per i prossimi 14 giorni",
    oldIntro: "Da allora il modello non è stato più eseguito: questa non è l'acqua di oggi.", newIntro: "Eseguita il {d}.",
    forecast: "Previsione giorno per giorno. Le frecce sinistra e destra cambiano il giorno.",
    base: "Modello base", combined: "Modelli combinati", sea: "Mare aperto", satellite: "Mare, satellite",
    forecastNote: "La fascia ombreggiata è l'intervallo al 90% del modello base. I cerchi vuoti segnano i giorni con un meteo fuori dalle condizioni su cui il modello è stato costruito: quei giorni vanno letti con più cautela. Il mare aperto fuori dalla laguna serve da contrasto: non può confermare la previsione della laguna.",
    domain: "Campo del modello", domainOut: "Fuori", domainIn: "Dentro",
    live: "Leggi il mare aperto adesso", loading: "Lettura…", liveFail: "Il servizio pubblico non risponde.",
    liveSea: "{v} oggi (modello Copernicus)", liveSat: "{v} il {d} (satellite)",
    errorTitle: "La previsione della laguna sbaglia di solito di circa {v}",
    errorIntro: "Errore tipico (RMSE, °C) secondo quanti giorni avanti guarda la previsione.",
    ahead: "Giorni avanti", lagoon: "Acqua della laguna",
    eFull: "Tutti i giorni di prova", eObserved: "Giorni osservati", eRolling: "Costruita giorno per giorno", days: "{n} giorni", daysRange: "{a}-{b} giorni",
    airForecast: "Aria, previsione originale", airCorrected: "Aria, con la nostra correzione",
    errorNote: "Le tre prove sulla laguna seguono regole diverse, quindi non sono una classifica dei modelli. Sulla temperatura dell'aria la nostra correzione aumenta l'errore a ogni distanza.",
    articleTitle: "Numeri dell'articolo",
    article: [["Osservazioni valide", "609", "71 siti di campionamento, 64 date distinte"], ["Errore del modello base", "1,554 °C", "RMSE, provato su date mai viste. Errore medio 1,274 °C"], ["Ondate, 1995-2024", "54", "485 giorni, in media 8,98 giorni ciascuna"], ["Ondate con due modelli di prova", "113, 128", "Quelle in più sono soprattutto fuori dall'estate"], ["Ondate all'anno", "0,93 → 2,67", "Media 1995-2009 → 2010-2024"], ["Giorni di ondata all'anno", "7,33 → 25,00", "Media 1995-2009 → 2010-2024"], ["Giorni osservati dentro un'ondata", "5", "In 3 ondate"], ["Giorni di ondata fuori dal campo del modello", "23,5%", "Condizioni mai viste dal modello, quindi meno certe"], ["Giorni ricostruiti", "22.330", "1964-2025. Questa pagina mostra i 10.958 giorni del 1995-2024"]],
    articleNote: "Questi risultati sono fissi. Non cambiano quando si aggiorna la previsione.",
    modelsTitle: "Modello migliore a ogni distanza", mObserved: "Giorni osservati", mRolling: "Costruita giorno per giorno",
    sourcesTitle: "Fonti e date", file: "File dei dati", until: "Dati fino al {d}",
    footer: "Prototipo scientifico. Non usare per la navigazione o per allerte sanitarie.", code: "Codice", policy: "Regole sui dati"
  }
};
const SOURCE_NAMES = { "Modello marino offshore": "Open sea, model", "SST satellitare offshore": "Open sea, satellite", "Forcing meteorologico operativo pubblico": "Weather", "Proxy marino pubblico di confronto": "Open sea, second model" };
const MODEL_NAMES = { SplineRidge_GAM_like: "Spline ridge", GradientBoosting_light: "Gradient boosting", RandomForest_light: "Random forest" };

let lang = "en";
try { lang = localStorage.getItem("sg-language") || "en"; } catch (_) { /* private mode */ }
if (!TEXT[lang]) lang = "en";

const t = (key, values = {}) => Object.entries(values).reduce((text, [k, v]) => text.replaceAll(`{${k}}`, v), TEXT[lang][key]);
const locale = () => (lang === "it" ? "it-IT" : "en-GB");
const num = (v, digits = 1) => Number(v).toLocaleString(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits });
const deg = (v) => `${num(v)} °C`;
const has = (v) => v !== null && v !== undefined && Number.isFinite(Number(v));
const utc = (iso) => new Date(`${iso}T12:00:00Z`);
const day = (iso, options = { day: "numeric", month: "long", year: "numeric" }) => new Intl.DateTimeFormat(locale(), { ...options, timeZone: "UTC" }).format(utc(iso));
const shift = (iso, days) => new Date(utc(iso).getTime() + days * 864e5).toISOString().slice(0, 10);

/* ---------- data ---------- */
// Every year is laid out on 366 slots, so the same date always sits in the same column.
const slot = (iso) => Math.round((Date.UTC(2024, iso.slice(5, 7) - 1, iso.slice(8)) - Date.UTC(2024, 0, 1)) / 864e5);
const years = new Map();
const usual = new Map();
for (const r of DATA.water_reconstruction) {
  const y = Number(r.date.slice(0, 4));
  if (!years.has(y)) years.set(y, { days: [], hot: 0 });
  years.get(y).days.push({ date: r.date, x: slot(r.date), water: r.reconstructed_c, normal: r.climatology_c, limit: r.p90_c, state: r.heatwave_like ? "hot" : r.above_p90 ? "warm" : "cell" });
  years.get(y).hot += r.heatwave_like ? 1 : 0;
  usual.set(r.date.slice(5), [r.climatology_c, r.p90_c]);
}
const CALENDAR = [...years.keys()];
for (const r of DATA.water_history || []) {
  if (r.lead_days !== 1) continue;
  const y = Number(r.date.slice(0, 4));
  if (!years.has(y)) years.set(y, { days: [], hot: null });
  const [normal, limit] = usual.get(r.date.slice(5));
  years.get(y).days.push({ date: r.date, x: slot(r.date), water: r.reference_model_c, normal, limit, state: "none" });
}
const ALL_YEARS = [...years.keys()];
const everyDay = ALL_YEARS.flatMap((y) => years.get(y).days);
const find = (iso) => everyDay.find((d) => d.date === iso);

const byDate = (rows, iso) => (rows || []).find((r) => r.date === iso);
const forecastDays = DATA.water_forecast.map((r) => {
  const step = byDate(DATA.multimodel_03.operational, r.date) || {};
  return {
    date: r.date, base: r.glm_c, low: r.q05_c, high: r.q95_c, normal: r.climatology_c, limit: r.p90_c, outside: r.in_domain === false,
    combined: step.enhanced_recursive_c,
    sea: byDate(DATA.copernicus.model_daily, r.date)?.value_c, satellite: byDate(DATA.copernicus.satellite_daily, r.date)?.value_c
  };
});

let selected = everyDay.filter((d) => d.state !== "none").reduce((a, b) => (b.water > a.water ? b : a));
let forecastIndex = Math.max(0, forecastDays.findIndex((d) => d.date === DATA.meta.reference_date));

/* ---------- drawing ---------- */
const mark = (color, kind = "line") => {
  const shape = kind === "ring" ? `<circle cx="10" cy="4" r="3" fill="var(--bg)" stroke="var(--${color})" stroke-width="1.5"/>` : kind === "dot" ? `<circle cx="10" cy="4" r="3" fill="var(--${color})"/>` : `<path d="M0 4H20" stroke="var(--${color})" stroke-width="2"${kind === "dash" ? ' stroke-dasharray="4 4"' : ""}/>`;
  return `<svg viewBox="0 0 20 8" aria-hidden="true">${shape}</svg>`;
};
const values = (rows) => rows.map((r) => `<div><dt>${r.mark || ""}${r.name}</dt><dd${r.hot ? ' class="hot"' : ""}>${r.value}</dd></div>`).join("");
const line = (points) => {
  let path = "", open = false;
  for (const p of points) {
    if (!p) { open = false; continue; }
    path += `${open ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    open = true;
  }
  return path;
};
const frame = () => {
  const width = $("calendar").clientWidth;
  return { width, left: 40, right: width < 560 ? 26 : 34 };
};
const months = (x, width) => [...Array(12).keys()].map((m) => {
  const at = Math.round((Date.UTC(2024, m, 1) - Date.UTC(2024, 0, 1)) / 864e5);
  return `<text x="${x(at)}" y="11">${new Intl.DateTimeFormat(locale(), { month: width < 560 ? "narrow" : "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, m, 1)))}</text>`;
}).join("");

const ROW = 15, TOP = 22;
function drawCalendar() {
  const { width, left, right } = frame();
  const w = (width - left - right) / 366;
  const x = (d) => left + d * w;
  const current = Number(selected.date.slice(0, 4));
  let out = `${months(x, width)}<text x="${width}" y="11" text-anchor="end">${t("count")}</text>`;
  CALENDAR.forEach((y, i) => {
    const top = TOP + i * ROW, on = y === current ? ' class="on"' : "";
    out += `<text x="0" y="${top + 10}"${on}>${y}</text><rect x="${left}" y="${top}" width="${366 * w}" height="${ROW - 4}" fill="var(--cell)"/>`;
    const { days, hot } = years.get(y);
    for (let a = 0; a < days.length;) {
      let b = a;
      while (b + 1 < days.length && days[b + 1].state === days[a].state) b += 1;
      if (days[a].state !== "cell") out += `<rect x="${x(days[a].x).toFixed(2)}" y="${top}" width="${((days[b].x - days[a].x + 1) * w).toFixed(2)}" height="${ROW - 4}" fill="var(--${days[a].state})"/>`;
      a = b + 1;
    }
    out += `<text x="${width}" y="${top + 10}" text-anchor="end"${on}>${hot}</text>`;
  });
  const row = CALENDAR.indexOf(current);
  if (row >= 0) out += `<rect x="${(x(selected.x + .5) - 2.5).toFixed(1)}" y="${TOP + row * ROW - 3}" width="5" height="${ROW + 2}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
  const height = TOP + CALENDAR.length * ROW;
  $("calendar").innerHTML = `<svg viewBox="0 0 ${width} ${height}" height="${height}" aria-hidden="true">${out}</svg>`;
}

function drawYear() {
  const { width, left, right } = frame();
  const height = width < 560 ? 190 : 230, bottom = height - 6;
  const x = (d) => left + (d + .5) * (width - left - right) / 366, y = (v) => bottom - v * (bottom - TOP) / 32;
  const { days } = years.get(Number(selected.date.slice(0, 4)));
  let out = months((d) => x(d - .5), width);
  for (const v of [0, 10, 20, 30]) out += `<path d="M${left} ${y(v)}H${width - right}" stroke="var(--rule)" class="rule"/><text x="0" y="${y(v) + 4}">${v} °C</text>`;
  for (let a = 0; a < days.length;) {
    let b = a;
    while (b + 1 < days.length && days[b + 1].state === days[a].state) b += 1;
    if (days[a].state === "hot") {
      const spell = days.slice(a, b + 1);
      const top = spell.map((d) => [x(d.x), y(Math.max(d.water, d.limit))]), base = spell.map((d) => [x(d.x), y(d.limit)]).reverse();
      out += `<path class="area" d="${line([...top, ...base])}Z" fill="var(--hot)"/>`;
    }
    a = b + 1;
  }
  const series = (key) => line(days.flatMap((d, i) => (i && d.x - days[i - 1].x > 2 ? [null, [x(d.x), y(d[key])]] : [[x(d.x), y(d[key])]])));
  out += `<path d="${series("limit")}" stroke="var(--limit)" class="thin"/><path d="${series("normal")}" stroke="var(--normal)" class="thin"/><path d="${series("water")}" stroke="var(--ink)" class="thin"/>`;
  out += `<path d="M${x(selected.x)} ${TOP}V${bottom}" stroke="var(--ink)" class="rule"/><circle cx="${x(selected.x)}" cy="${y(selected.water)}" r="4.5" fill="var(--ink)"/>`;
  $("year").innerHTML = `<svg viewBox="0 0 ${width} ${height}" height="${height}" role="img" aria-label="${t("year", { y: selected.date.slice(0, 4) })}">${out}</svg>`;
}

function showDay(d) {
  $("day-title").textContent = day(d.date);
  $("day").innerHTML = values([
    { name: t("water"), value: deg(d.water), mark: mark("ink") },
    { name: t("normal"), value: deg(d.normal), mark: mark("normal") },
    { name: t("threshold"), value: deg(d.limit), mark: mark("limit") },
    { name: t("state"), value: t({ hot: "isHot", warm: "isWarm", cell: "isCell", none: "isNone" }[d.state]), hot: d.state === "hot" }
  ]);
}

function select(d) {
  if (!d) return;
  selected = d;
  const y = Number(d.date.slice(0, 4)), i = ALL_YEARS.indexOf(y);
  $("prev").disabled = i === 0;
  $("next").disabled = i === ALL_YEARS.length - 1;
  $("calendar").setAttribute("aria-valuemax", DATA.water_reconstruction.length - 1);
  $("calendar").setAttribute("aria-valuenow", Math.min(everyDay.indexOf(d), DATA.water_reconstruction.length - 1));
  $("calendar").setAttribute("aria-valuetext", `${day(d.date)}, ${deg(d.water)}`);
  drawCalendar(); drawYear(); showDay(d);
}
// The same day in another year, or the nearest one that exists there.
const sameDay = (y) => years.get(y)?.days.reduce((a, b) => (Math.abs(b.x - selected.x) < Math.abs(a.x - selected.x) ? b : a));

const forecastSpan = () => {
  const { width, left, right } = frame();
  return { width, left, right, step: (width - left - right) / (forecastDays.length - 1) };
};
function drawForecast() {
  const { width, left, right, step } = forecastSpan();
  const height = width < 560 ? 250 : 320, bottom = height - 8, now = forecastDays[forecastIndex];
  const all = forecastDays.flatMap((d) => [d.low, d.high, d.combined, d.sea, d.satellite, d.normal, d.limit]).filter(has);
  const min = Math.floor(Math.min(...all) / 2) * 2, max = Math.ceil(Math.max(...all) / 2) * 2;
  const x = (i) => left + i * step, y = (v) => bottom - (v - min) * (bottom - TOP - 6) / (max - min);
  const series = (key) => line(forecastDays.map((d, i) => (has(d[key]) ? [x(i), y(d[key])] : null)));
  let out = "";
  for (let v = min; v <= max; v += width < 560 ? 4 : 2) out += `<path d="M${left} ${y(v)}H${width - right}" stroke="var(--rule)" class="rule"/><text x="0" y="${y(v) + 4}">${v} °C</text>`;
  forecastDays.forEach((d, i) => {
    if (i % (width < 560 ? 4 : 2) === 0) out += `<text x="${x(i)}" y="11" text-anchor="${i ? (i === forecastDays.length - 1 ? "end" : "middle") : "start"}">${day(d.date, { day: "numeric", month: "short" })}</text>`;
  });
  const band = [...forecastDays.map((d, i) => [x(i), y(d.high)]), ...forecastDays.map((d, i) => [x(i), y(d.low)]).reverse()];
  out += `<path class="area" d="${line(band)}Z" fill="var(--band)"/>`;
  out += `<path d="${series("limit")}" stroke="var(--limit)"/><path d="${series("normal")}" stroke="var(--normal)"/><path d="${series("sea")}" stroke="var(--sea)"/>`;
  out += `<path d="${series("combined")}" stroke="var(--ink)" stroke-dasharray="5 5"/><path d="${series("base")}" stroke="var(--ink)"/>`;
  forecastDays.forEach((d, i) => { if (has(d.satellite)) out += `<circle cx="${x(i)}" cy="${y(d.satellite)}" r="4" fill="var(--sea)"/>`; });
  forecastDays.forEach((d, i) => { if (d.outside && has(d.base) && i !== forecastIndex) out += `<circle cx="${x(i)}" cy="${y(d.base)}" r="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`; });
  out += `<path d="M${x(forecastIndex)} ${TOP}V${bottom}" stroke="var(--ink)" class="rule"/><circle cx="${x(forecastIndex)}" cy="${y(now.base)}" r="4.5" fill="${now.outside ? "var(--bg)" : "var(--ink)"}" stroke="var(--ink)" stroke-width="${now.outside ? 2 : 0}"/>`;
  $("forecast").innerHTML = `<svg viewBox="0 0 ${width} ${height}" height="${height}" aria-hidden="true">${out}</svg>`;

  const or = (v) => (has(v) ? deg(v) : "-");
  $("forecast-day").textContent = day(now.date);
  $("forecast-values").innerHTML = values([
    { name: t("base"), value: deg(now.base), mark: mark("ink") },
    { name: t("combined"), value: or(now.combined), mark: mark("ink", "dash") },
    { name: t("normal"), value: deg(now.normal), mark: mark("normal") },
    { name: t("threshold"), value: deg(now.limit), mark: mark("limit") },
    { name: t("sea"), value: or(now.sea), mark: mark("sea") },
    { name: t("satellite"), value: or(now.satellite), mark: mark("sea", "dot") },
    { name: t("domain"), value: now.outside ? t("domainOut") : t("domainIn"), mark: mark("ink", "ring") }
  ]);
  const node = $("forecast");
  node.setAttribute("aria-valuemax", forecastDays.length - 1);
  node.setAttribute("aria-valuenow", forecastIndex);
  node.setAttribute("aria-valuetext", `${day(now.date)}, ${deg(now.base)}${now.outside ? `, ${t("domain")}: ${t("domainOut")}` : ""}`);
}

/* ---------- words and tables ---------- */
function writeText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = t(n.dataset.t); });
  document.querySelectorAll("[data-lang]").forEach((n) => n.setAttribute("aria-pressed", String(n.dataset.lang === lang)));
  for (const id of ["prev", "next"]) $(id).textContent = t(id);
  $("calendar").setAttribute("aria-label", t("calendar"));
  $("forecast").setAttribute("aria-label", t("forecast"));
  $("live-value").textContent = "";

  const total = (from) => CALENDAR.slice(from, from + 5).reduce((sum, y) => sum + years.get(y).hot, 0);
  const last = CALENDAR.length - 5;
  $("heat-title").textContent = t("headline", { a: total(0), b: total(last), p: `${CALENDAR[0]}\u2060-\u2060${CALENDAR[4]}`, q: `${CALENDAR[last]}\u2060-\u2060${CALENDAR.at(-1)}` });
  $("calendar-key").innerHTML = [["hot", "kHot"], ["warm", "kWarm"], ["cell", "kCell"]].map(([c, k]) => `<li><i class="${c}"></i>${t(k)}</li>`).join("");

  const issued = day(DATA.meta.reference_date);
  const fresh = Date.now() - new Date(DATA.meta.generated_at).getTime() < 36 * 36e5;
  $("forecast-title").textContent = fresh ? t("newTitle") : t("oldTitle", { d: issued });
  $("forecast-intro").textContent = fresh ? t("newIntro", { d: issued }) : t("oldIntro");

  const m = DATA.multimodel_03, leads = [1, 3, 5, 7, 14];
  const at = (rows, lead) => rows.find((r) => r.lead_days === lead);
  const mean = leads.reduce((sum, l) => sum + at(m.observed_day_skill, l).rmse_c, 0) / leads.length;
  $("error-title").textContent = t("errorTitle", { v: `${num(mean, 0)} °C` });
  const size = (rows) => {
    const n = rows.map((r) => r.n), a = Math.min(...n), b = Math.max(...n), f = (v) => v.toLocaleString(locale(), { useGrouping: "always" });
    return a === b ? t("days", { n: f(a) }) : t("daysRange", { a: f(a), b: f(b) });
  };
  const row = (name, rows, key, extra = "") => `<tr${extra}><th scope="row">${name}<small>${size(rows.map((r) => ({ n: r.n ?? r.n_days })))}</small></th>${leads.map((l) => `<td>${at(rows, l) ? num(at(rows, l)[key], 2) : "-"}</td>`).join("")}</tr>`;
  const air = DATA.air_verification.performance;
  $("errors").innerHTML = `<thead><tr><th scope="col">${t("ahead")}</th>${leads.map((l) => `<th scope="col">${l}</th>`).join("")}</tr></thead><tbody>`
    + row(t("eFull"), m.direct_full_run_skill, "rmse_c") + row(t("eObserved"), m.observed_day_skill, "rmse_c") + row(t("eRolling"), m.recursive_skill, "rmse_c")
    + row(t("airForecast"), air, "rmse_original_c", ' class="gap"') + row(t("airCorrected"), air, "rmse_corrected_c") + "</tbody>";

  $("article").innerHTML = `<tbody>${TEXT[lang].article.map(([name, value, note]) => `<tr><th scope="row">${name}<small>${note}</small></th><td>${value}</td></tr>`).join("")}</tbody>`;
  const model = (rows, l) => (at(rows, l) ? MODEL_NAMES[at(rows, l).model] || at(rows, l).model : "-");
  $("models").innerHTML = `<thead><tr><th scope="col">${t("ahead")}</th><th scope="col">${t("mObserved")}</th><th scope="col">${t("mRolling")}</th></tr></thead><tbody>${m.recursive_skill.map((r) => `<tr><th scope="row">${r.lead_days}</th><td>${model(m.observed_day_skill, r.lead_days)}</td><td>${model(m.recursive_skill, r.lead_days)}<small>${num(r.rmse_c, 2)} °C</small></td></tr>`).join("")}</tbody>`;
  const until = [DATA.copernicus.model_daily, DATA.copernicus.satellite_daily, DATA.weather, DATA.offshore_proxy].map((rows) => rows.at(-1).date);
  $("sources").innerHTML = `<tbody>${DATA.sources.map((s, i) => `<tr><th scope="row"><a href="${s.url}" rel="noopener">${s.label}</a><small>${lang === "en" ? SOURCE_NAMES[s.role] || s.role : s.role}</small></th><td>${t("until", { d: day(until[i]) })}</td></tr>`).join("")}<tr><th scope="row"><a href="data/forecast_public.json">${t("file")}</a></th><td>${day(DATA.meta.generated_at.slice(0, 10))}</td></tr></tbody>`;
}

/* ---------- open sea, read on request ---------- */
async function readSea(date, satellite) {
  const layer = satellite
    ? "SST_MED_SST_L4_NRT_OBSERVATIONS_010_004/SST_MED_SST_L4_NRT_OBSERVATIONS_010_004_c_V2_202311/analysed_sst"
    : "MEDSEA_ANALYSISFORECAST_PHY_006_013/cmems_mod_med_phy-tem_anfc_4.2km_P1D-m_202511/thetao";
  const url = `https://mds-wmts-dta.lobelia.earth/teroWmts/?service=WMTS&request=GetFeatureInfo&layer=${encodeURIComponent(layer)}&tilematrixset=EPSG%3A3857&tilematrix=10&tilerow=390&tilecol=538&i=28&j=195&INFOFORMAT=text%2Fhtml${satellite ? "" : "&elevation=-1.0182366371154785"}&time=${date}T00%3A00%3A00.000000000`;
  const response = await fetch(url, { mode: "cors", cache: "no-store", signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const page = new DOMParser().parseFromString(await response.text(), "text/html");
  const raw = parseFloat(page.querySelectorAll("table tr:last-child td")[4]?.textContent);
  if (!Number.isFinite(raw)) throw new Error("no value");
  return satellite ? raw - 273.15 : raw;
}
async function readLive() {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome" }).format(new Date());
  $("live").disabled = true;
  $("live-value").textContent = t("loading");
  const satellite = async () => {
    for (const back of [1, 2, 3]) {
      try { return { date: shift(today, -back), value: await readSea(shift(today, -back), true) }; } catch (_) { /* not published yet */ }
    }
    throw new Error("no satellite value");
  };
  const [sea, sat] = await Promise.allSettled([readSea(today, false), satellite()]);
  const parts = [];
  if (sea.status === "fulfilled") parts.push(t("liveSea", { v: deg(sea.value) }));
  if (sat.status === "fulfilled") parts.push(t("liveSat", { v: deg(sat.value.value), d: day(sat.value.date, { day: "numeric", month: "long" }) }));
  $("live-value").textContent = parts.join(", ") || t("liveFail");
  $("live").disabled = false;
}

/* ---------- controls ---------- */
function calendarDay(event) {
  const { width, left, right } = frame(), box = $("calendar").getBoundingClientRect();
  const row = Math.floor((event.clientY - box.top - TOP + 2) / ROW);
  if (row < 0 || row >= CALENDAR.length) return null;
  const at = Math.min(365, Math.max(0, Math.floor((event.clientX - box.left - left) * 366 / (width - left - right))));
  return years.get(CALENDAR[row]).days.reduce((a, b) => (Math.abs(b.x - at) < Math.abs(a.x - at) ? b : a));
}
function yearDay(event) {
  const { width, left, right } = frame(), at = (event.clientX - $("year").getBoundingClientRect().left - left) * 366 / (width - left - right);
  return years.get(Number(selected.date.slice(0, 4))).days.reduce((a, b) => (Math.abs(b.x - at) < Math.abs(a.x - at) ? b : a));
}
function forecastAt(event) {
  const { left, step } = forecastSpan();
  forecastIndex = Math.min(forecastDays.length - 1, Math.max(0, Math.round((event.clientX - $("forecast").getBoundingClientRect().left - left) / step)));
  drawForecast();
}
// A tap or a press-and-drag picks a day. Vertical swipes still scroll the page.
function pick(node, handler) {
  let down = false;
  node.addEventListener("pointerdown", (e) => { if (e.button === 0) { down = true; handler(e); } });
  node.addEventListener("pointermove", (e) => { if (down) handler(e); });
  for (const end of ["pointerup", "pointercancel"]) window.addEventListener(end, () => { down = false; });
}
pick($("calendar"), (e) => select(calendarDay(e)));
pick($("year"), (e) => select(yearDay(e)));
pick($("forecast"), forecastAt);

$("calendar").addEventListener("keydown", (e) => {
  const y = Number(selected.date.slice(0, 4)), days = years.get(y).days;
  const next = {
    ArrowLeft: () => everyDay[everyDay.indexOf(selected) - 1], ArrowRight: () => everyDay[everyDay.indexOf(selected) + 1],
    ArrowUp: () => sameDay(y - 1), ArrowDown: () => sameDay(y + 1), Home: () => days[0], End: () => days.at(-1)
  }[e.key];
  if (next) { e.preventDefault(); select(next()); }
});
$("forecast").addEventListener("keydown", (e) => {
  const next = { ArrowLeft: forecastIndex - 1, ArrowRight: forecastIndex + 1, ArrowDown: forecastIndex - 1, ArrowUp: forecastIndex + 1, Home: 0, End: forecastDays.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  forecastIndex = Math.min(forecastDays.length - 1, Math.max(0, next));
  drawForecast();
});
$("prev").addEventListener("click", () => select(sameDay(Number(selected.date.slice(0, 4)) - 1)));
$("next").addEventListener("click", () => select(sameDay(Number(selected.date.slice(0, 4)) + 1)));
$("live").addEventListener("click", readLive);
document.querySelectorAll("[data-lang]").forEach((n) => n.addEventListener("click", () => {
  lang = n.dataset.lang;
  try { localStorage.setItem("sg-language", lang); } catch (_) { /* session only */ }
  render();
}));

function render() { writeText(); select(selected); drawForecast(); }
let drawn = 0;
new ResizeObserver(() => {
  const width = $("calendar").clientWidth;
  if (width !== drawn) { drawn = width; drawCalendar(); drawYear(); drawForecast(); }
}).observe($("calendar"));
render();
