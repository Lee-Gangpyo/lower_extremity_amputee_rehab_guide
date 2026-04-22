import {
  appendixGuidePart,
  assessmentTemplates,
  demoPatients,
  demoSessions,
  getAllGuideSections,
  getAllReferenceItems,
  guideParts,
  prostheticModels,
  referenceCollection,
  roleAssignments,
  videos,
} from "@/content/site-content";
import type { GuideSection } from "@/lib/types";

function dedupeById<T extends { id: string }>(items: T[]) {
  return items.filter(
    (item, index, collection) =>
      collection.findIndex((candidate) => candidate.id === item.id) === index,
  );
}

export function findGuidePartBySlug(partSlug: string) {
  return guideParts.find((part) => part.slug === partSlug);
}

export function findPartBySlug(partSlug: string) {
  if (partSlug === appendixGuidePart.slug) {
    return appendixGuidePart;
  }

  return findGuidePartBySlug(partSlug);
}

export function findReferenceItemById(sectionId: string) {
  return referenceCollection.items.find((item) => item.id === sectionId);
}

export function findReferenceItemBySlug(slug: string) {
  return referenceCollection.items.find((item) => item.slug === slug);
}

export function findSection(partSlug: string, sectionSlug: string) {
  if (partSlug === appendixGuidePart.slug) {
    const group = appendixGuidePart.groups[0];
    const section = group?.sections.find((candidate) => candidate.slug === sectionSlug);
    return group && section
      ? {
          part: appendixGuidePart,
          group,
          section,
        }
      : null;
  }

  const part = findGuidePartBySlug(partSlug);
  if (!part) {
    return null;
  }

  const group = part.groups.find((candidate) =>
    candidate.sections.some((section) => section.slug === sectionSlug),
  );
  const section = group?.sections.find((candidate) => candidate.slug === sectionSlug);

  return part && group && section
    ? {
        part,
        group,
        section,
      }
    : null;
}

export function getAllSectionRoutes() {
  return [
    ...getAllGuideSections().map(({ part, slug }) => ({
      part: part.slug,
      section: slug,
    })),
    ...getAllReferenceItems().map((item) => ({
      part: appendixGuidePart.slug,
      section: item.slug,
    })),
  ];
}

export function getSectionContext(partSlug: string, sectionSlug: string) {
  const match = findSection(partSlug, sectionSlug);
  if (!match) {
    return null;
  }

  const sectionIndex = match.part.sections.findIndex(
    (candidate) => candidate.id === match.section.id,
  );

  return {
    ...match,
    previousSection: sectionIndex > 0 ? match.part.sections[sectionIndex - 1] : null,
    nextSection:
      sectionIndex < match.part.sections.length - 1
        ? match.part.sections[sectionIndex + 1]
        : null,
  };
}

export function findAssessmentTemplate(templateId: string) {
  return assessmentTemplates.find((template) => template.id === templateId);
}

export function findModel(modelId: string) {
  return prostheticModels.find((model) => model.id === modelId);
}

export function findVideo(videoId: string) {
  return videos.find((video) => video.id === videoId);
}

export function findPatient(patientId: string) {
  return demoPatients.find((patient) => patient.id === patientId);
}

export function findSession(sessionId: string) {
  return demoSessions.find((session) => session.id === sessionId);
}

export function getPatientSessions(patientId: string) {
  return demoSessions.filter((session) => session.patientId === patientId);
}

export function getSectionsByAssessmentId(templateId: string) {
  return dedupeById(
    getAllGuideSections().filter((section) =>
      section.relatedAssessmentIds?.includes(templateId),
    ),
  );
}

export function getSectionsByModelId(modelId: string) {
  return dedupeById(
    getAllGuideSections().filter((section) => section.relatedModelIds?.includes(modelId)),
  );
}

export function getSectionsByVideoId(videoId: string) {
  return dedupeById(
    getAllGuideSections().filter((section) => section.relatedVideoIds?.includes(videoId)),
  );
}

export function getSectionsByReferenceId(referenceId: string) {
  return dedupeById(
    getAllGuideSections().filter((section) => section.relatedSectionIds?.includes(referenceId)),
  );
}

export function getRelatedSectionsForSection(section: GuideSection) {
  const relatedSections = section.relatedSectionIds
    ?.map((relatedId) =>
      [...guideParts.flatMap((part) => part.sections), ...referenceCollection.items].find(
        (candidate) => candidate.id === relatedId,
      ),
    )
    .filter((candidate): candidate is GuideSection => Boolean(candidate));

  return relatedSections ?? [];
}

export function getReferenceHref(section: GuideSection) {
  return `/appendix#${section.slug}`;
}

export {
  appendixGuidePart,
  assessmentTemplates,
  demoPatients,
  demoSessions,
  getAllGuideSections,
  getAllReferenceItems,
  guideParts,
  prostheticModels,
  referenceCollection,
  roleAssignments,
  videos,
};
