export type UserRole = "clinician" | "admin";
export type GuideSectionKind = "guide" | "assessment" | "model" | "reference";
export type SearchEntryType = "section" | "assessment" | "model" | "video" | "reference";

export type ContentBlock =
  | {
      type: "rich_text";
      title?: string;
      paragraphs: string[];
    }
  | {
      type: "table";
      title: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: "warning";
      title: string;
      items: string[];
    }
  | {
      type: "term_list";
      title: string;
      terms: Array<{
        term: string;
        description: string;
      }>;
    }
  | {
      type: "video_card";
      title: string;
      videoId: string;
    }
  | {
      type: "model_card";
      title: string;
      modelId: string;
    }
  | {
      type: "figure";
      title: string;
      caption: string;
      reference: string;
    }
  | {
      type: "checklist";
      title: string;
      items: string[];
    };

export interface GuideSection {
  id: string;
  slug: string;
  title: string;
  navLabel: string;
  page: number;
  summary: string;
  tags: string[];
  groupId: string;
  order: number;
  kind: GuideSectionKind;
  blocks: ContentBlock[];
  relatedAssessmentIds?: string[];
  relatedModelIds?: string[];
  relatedVideoIds?: string[];
  relatedSectionIds?: string[];
}

export interface GuideGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  sections: GuideSection[];
}

export interface GuidePart {
  id: string;
  slug: string;
  label: string;
  title: string;
  description: string;
  accent: string;
  groups: GuideGroup[];
  sections: GuideSection[];
}

export interface ReferenceCollection {
  id: string;
  slug: string;
  label: string;
  title: string;
  description: string;
  items: GuideSection[];
}

export interface VideoResource {
  id: string;
  title: string;
  stage: string;
  audience: "하퇴" | "대퇴" | "공통";
  page: number;
  description: string;
  youtubeUrl?: string;
}

export interface ProstheticModel {
  id: string;
  slug: string;
  name: string;
  manufacturer: string;
  category: string;
  page: number;
  activityLevel: string;
  bestFor: string;
  features: string[];
  trainingFocus: string[];
}

export interface AssessmentOption {
  label: string;
  value: string;
  score: number;
}

export interface AssessmentItem {
  id: string;
  label: string;
  type: "number" | "select" | "boolean" | "text";
  helperText?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: AssessmentOption[];
}

export interface ScoreBand {
  min: number;
  max: number;
  label: string;
  description: string;
}

export interface AssessmentTemplate {
  id: string;
  slug: string;
  title: string;
  description: string;
  page: number;
  scoring: {
    method: "sum" | "average" | "countTrue" | "none";
    label: string;
    interpretation?: ScoreBand[];
  };
  items: AssessmentItem[];
}

export type AssessmentResponseValue = string | number | boolean;
export type AssessmentResponseMap = Record<string, AssessmentResponseValue>;

export interface PatientRecord {
  id: string;
  name: string;
  amputationLevel: string;
  goal: string;
  assignedClinician: string;
  riskLabel: string;
  lastSessionId?: string;
}

export interface AssessmentSessionRecord {
  id: string;
  patientId: string;
  templateId: string;
  title: string;
  status: "초안" | "진행 중" | "검토 완료";
  updatedAt: string;
  note: string;
  initialResponses: AssessmentResponseMap;
}

export interface RoleAssignment {
  email: string;
  role: UserRole;
  note: string;
}

export interface SearchEntry {
  id: string;
  type: SearchEntryType;
  kind: SearchEntryType;
  group: string;
  title: string;
  description: string;
  href: string;
  keywords: string[];
  breadcrumbs: string[];
}
