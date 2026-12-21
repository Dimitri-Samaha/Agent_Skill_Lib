// The single data module. Every page gets skill data from here, never from the files directly,
// so a backend can replace catalog.json later by changing only this file.

import { config, AI_APPS, EDITIONS } from "./config.js";

const SUPPORTED_SCHEMA = 1;
let catalogPromise = null;

/** Load the catalog once per page. Resolves to { domains, skills, kits, guides, generatedAt }. */
export function getCatalog() {
  if (!catalogPromise) {
    catalogPromise = fetch(dataUrl("catalog.json"), { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`Catalog request failed (${res.status})`);
        return res.json();
      })
      .then((catalog) => {
        if (catalog.schemaVersion !== SUPPORTED_SCHEMA) {
          console.warn(`catalog.json schemaVersion ${catalog.schemaVersion}, website expects ${SUPPORTED_SCHEMA}`);
        }
        return {
          generatedAt: catalog.generatedAt,
          lastUpdated: catalog.lastUpdated || null,
          domains: catalog.domains || [],
          skills: catalog.skills || [],
          kits: catalog.kits || [],
          guides: catalog.guides || [],
        };
      })
      .catch((err) => {
        catalogPromise = null; // allow a retry
        throw err;
      });
  }
  return catalogPromise;
}

export async function getSkill(id) {
  const { skills } = await getCatalog();
  return skills.find((s) => s.id === id) || null;
}

export async function getDomain(id) {
  const { domains } = await getCatalog();
  return domains.find((d) => d.id === id) || null;
}

/** Skills grouped by domain, both in catalog order. Domains with no skills are left out. */
export async function getSkillsByDomain() {
  const { domains, skills } = await getCatalog();
  return domains
    .map((domain) => ({ domain, skills: skills.filter((s) => s.domain === domain.id) }))
    .filter((group) => group.skills.length > 0);
}

/** Simple search: every word typed must appear somewhere in the skill's text. */
export function matchesSearch(skill, domain, query) {
  return matchesWords(query, [
    skill.name,
    skill.summary,
    skill.description,
    domain?.name,
    ...(skill.examples || []),
    ...(skill.modules || []),
    ...(skill.madeFor || []),
    ...(skill.tags || []),
  ]);
}

// ---------- Kits (CONTRACT.md 6.1) ----------
// A kit's "group" is "general" (for everyone) or a domain id (one kit per field).

export async function getKit(id) {
  const { kits } = await getCatalog();
  return kits.find((k) => k.id === id) || null;
}

/** Kits for everyone, then kits for a field (each with its domain), both in catalog order. */
export async function getKitGroups() {
  const { kits, domains } = await getCatalog();
  return {
    general: kits.filter((k) => k.group === "general"),
    fields: kits
      .filter((k) => k.group !== "general")
      .map((kit) => ({ kit, domain: domains.find((d) => d.id === kit.group) || null })),
  };
}

/** The kits of one field (usually one). */
export async function getKitsForDomain(domainId) {
  const { kits } = await getCatalog();
  return kits.filter((k) => k.group === domainId);
}

/** Same search as for skills, over a kit's own text (CONTRACT.md 6.3). */
export function matchesKitSearch(kit, domain, query) {
  return matchesWords(query, [kit.name, kit.headline, kit.summary, kit.description, domain?.name, ...(kit.madeFor || []), ...(kit.changes || [])]);
}

// ---------- Guides (CONTRACT.md 6.2) ----------

export async function getGuides() {
  return (await getCatalog()).guides;
}

/** A guide's entry in the catalog, plus its blocks, loaded from its own file. */
export async function getGuide(id) {
  const entry = (await getGuides()).find((g) => g.id === id);
  if (!entry) return null;
  const res = await fetch(dataUrl(entry.path), { cache: "no-cache" });
  if (!res.ok) throw new Error(`Guide request failed (${res.status})`);
  const file = await res.json();
  return { ...entry, ...file, blocks: file.blocks || [] };
}

function matchesWords(query, texts) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = normalize(texts.filter(Boolean).join(" "));
  return words.every((w) => haystack.includes(w));
}

function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// ---------- Choices: what the user can pick, and what is available ----------
// Every edition, AI and way of using it is always listed (DECISIONS.md 6.16-6.18).
// "available: false" means it's missing from the catalog: the page shows it deactivated.

/** Both editions, in display order, each with "available". */
export function getEditionChoices(skill) {
  return EDITIONS.map((e) => ({ ...e, available: !!skill.editions?.[e.id] }));
}

/** Editions this skill really has. */
export function getEditions(skill) {
  return getEditionChoices(skill).filter((e) => e.available);
}

/**
 * Every AI and its ways of using it, each with "available".
 * editionId: check that edition only; null = available in any edition.
 */
export function getAppChoices(skill, editionId = null) {
  const editionIds = editionId ? [editionId] : Object.keys(skill.editions || {});
  const has = (appId, variantId) => editionIds.some((e) => !!getTarget(skill, e, appId, variantId));
  return AI_APPS.map((app) => {
    const variants = app.variants?.map((v) => ({ ...v, available: has(app.id, v.id) }));
    const available = variants ? variants.some((v) => v.available) : has(app.id);
    return { ...app, variants, available };
  });
}

/**
 * Turn a wished-for choice into a valid one: the wished AI/way if available, otherwise the first
 * available AI and its first available way (default: Claude, its first way; CONTRACT.md 3, Defaults).
 */
export function resolveAppChoice(appChoices, { appId, variantId } = {}) {
  const app = appChoices.find((a) => a.id === appId && a.available) || appChoices.find((a) => a.available);
  if (!app) return { appId: null, variantId: null };
  if (!app.variants) return { appId: app.id, variantId: null };
  const variant = app.variants.find((v) => v.id === variantId && v.available) || app.variants.find((v) => v.available);
  return { appId: app.id, variantId: variant.id };
}

/** The wished-for edition if available, otherwise the first available one (Full first). */
export function resolveEdition(skill, editionId) {
  const choices = getEditionChoices(skill);
  return (choices.find((e) => e.id === editionId && e.available) || choices.find((e) => e.available))?.id || null;
}

/** The downloadable file for a choice, or null. */
export function getTarget(skill, editionId, appId, variantId) {
  const target = skill.editions?.[editionId]?.targets?.[appId];
  if (!target) return null;
  if (target.variants) return target.variants[variantId] || null;
  return target; // no variants in the catalog: the same file for every way of using it
}

/** The tutorial for an AI and its way of using it. */
export function getTutorialUrl(appId, variantId) {
  const app = AI_APPS.find((a) => a.id === appId);
  if (!app) return null;
  if (app.variants) return app.variants.find((v) => v.id === variantId)?.tutorial || null;
  return app.tutorial;
}

/** Full URL of a file listed in the catalog. */
export function dataUrl(path) {
  return config.dataBaseUrl + String(path).replace(/^\/+/, "");
}

/** Fetch a text file listed in the catalog (copy-paste texts, ChatGPT instructions). */
export async function getText(path) {
  const res = await fetch(dataUrl(path), { cache: "no-cache" });
  if (!res.ok) throw new Error(`Text request failed (${res.status})`);
  return res.text();
}
