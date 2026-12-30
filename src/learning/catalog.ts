import { REAL_WORLD } from "../lab/systemdesign/realWorld";
import { DESIGNS } from "../lab/systemdesign/designs";
import { DEEP_STUDIES } from "../lab/systemdesign/deepStudies";
import { STUDY_PLANS } from "../lab/systemdesign/studyPlans";
import { STUDY_INTERFACES } from "../lab/systemdesign/studyInterfaces";
import { articles } from "../lib/articles";
import { learningArticles } from "./content";

export const SITE = "https://charankumar.com";
export const UPDATED = "2026-12-30";
export const studyPath = (slug: string) => "/system-design/" + (slug === "zerodha" ? "zerodha-kite" : slug);
export const studies = [...REAL_WORLD, ...DESIGNS].filter(d => !!DEEP_STUDIES[d.slug]).map(design => ({
  design,
  study: DEEP_STUDIES[design.slug],
  requirements: STUDY_PLANS[design.slug],
  interfaces: DEEP_STUDIES[design.slug].interfaces ?? (STUDY_INTERFACES[design.slug] ?? []).map(([operation, behavior]) => ({ operation, behavior })),
  path: studyPath(design.slug),
  title: `${design.title} System Design: Architecture and Capacity Planning`,
  description: `Explore ${design.title} system design with requirements, worked capacity estimates, architecture flows, UML classes and entity tables.`,
}));
export const posts = [...learningArticles, ...articles].map(article => ({ ...article, path: "/blog/" + article.slug }));

export const pagePaths = ["/system-design", "/blog", ...studies.map(s => s.path), ...posts.map(p => p.path)];
