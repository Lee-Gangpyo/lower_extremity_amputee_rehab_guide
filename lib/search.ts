import {
  assessmentTemplates,
  getAllGuideSections,
  getAllReferenceItems,
  prostheticModels,
  videos,
} from "@/lib/content";
import type { SearchEntry } from "@/lib/types";

const SEARCH_GROUP_ORDER = ["가이드", "평가", "모델", "영상", "부록"] as const;

export function buildSearchEntries(): SearchEntry[] {
  const sectionEntries = getAllGuideSections().map(({ part, ...section }) => {
    const group = part.groups.find((candidate) => candidate.id === section.groupId);

    return {
      id: section.id,
      type: "section" as const,
      kind: "section" as const,
      group: "가이드",
      title: section.title,
      description: section.summary,
      href: `/guide/${part.slug}/${section.slug}`,
      keywords: [...section.tags, section.navLabel, part.title, group?.title ?? ""],
      breadcrumbs: ["가이드", part.title, group?.title ?? part.title],
    };
  });

  const assessmentEntries = assessmentTemplates.map((template) => ({
    id: template.id,
    type: "assessment" as const,
    kind: "assessment" as const,
    group: "평가",
    title: template.title,
    description: template.description,
    href: `/assessments#${template.slug}`,
    keywords: [template.slug, template.title, "평가", "평가도구"],
    breadcrumbs: ["평가도구"],
  }));

  const modelEntries = prostheticModels.map((model) => ({
    id: model.id,
    type: "model" as const,
    kind: "model" as const,
    group: "모델",
    title: model.name,
    description: `${model.manufacturer} · ${model.category} · ${model.bestFor}`,
    href: `/prosthetic-knees#${model.slug}`,
    keywords: [model.manufacturer, model.category, model.activityLevel, "의지모델"],
    breadcrumbs: ["의지모델", model.category],
  }));

  const videoEntries = videos.map((video) => ({
    id: video.id,
    type: "video" as const,
    kind: "video" as const,
    group: "영상",
    title: video.title,
    description: `${video.audience} · ${video.stage} · ${video.description}`,
    href: `/videos#${video.id}`,
    keywords: [video.audience, video.stage, "홈재활", "운동영상", "영상"],
    breadcrumbs: ["운동영상", `${video.audience} · ${video.stage}`],
  }));

  const referenceEntries = getAllReferenceItems().map((item) => ({
    id: item.id,
    type: "reference" as const,
    kind: "reference" as const,
    group: "부록",
    title: item.title,
    description: item.summary,
    href: `/appendix#${item.slug}`,
    keywords: [...item.tags, "참고자료", "부록"],
    breadcrumbs: ["부록", "참고자료"],
  }));

  return [
    ...sectionEntries,
    ...assessmentEntries,
    ...modelEntries,
    ...videoEntries,
    ...referenceEntries,
  ];
}

export function searchEntries(query: string) {
  const normalized = query.trim().toLowerCase();
  const entries = buildSearchEntries();

  if (!normalized) {
    return entries;
  }

  return entries.filter((entry) => {
    const haystack = [
      entry.title,
      entry.description,
      entry.group,
      entry.keywords.join(" "),
      entry.breadcrumbs.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function groupSearchEntries(entries: SearchEntry[]) {
  return SEARCH_GROUP_ORDER.map((group) => ({
    group,
    items: entries.filter((entry) => entry.group === group),
  })).filter((entry) => entry.items.length > 0);
}
