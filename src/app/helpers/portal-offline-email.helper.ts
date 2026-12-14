import { PORTAL_OFFLINE_MODE } from "../data/portal-status.config";
import { Task, DocumentItem, RejectionReason } from "../../services/recruitment-data.service";
import { AppLang, TranslationService } from "../i18n";
import {
  EMAILS_SUBJECTS_HEADERS_FR,
  EMAILS_SUBJECTS_HEADERS_EN,
} from "../i18n/dictionaries/emails-subjects-headers.dict";
import { CategorizedRejections } from "../generators/task-rejections-shared.helper";

// @temporary-portal-offline — Bilingual fallback notice strings
const PORTAL_NOTICE_FR = EMAILS_SUBJECTS_HEADERS_FR["emailHeader.portalInactiveNotice"];
const PORTAL_NOTICE_EN = EMAILS_SUBJECTS_HEADERS_EN["emailHeader.portalInactiveNotice"];

// @temporary-portal-offline — Regional email addresses for Quebec AOR
const QUEBEC_DOCS_EMAIL_REGIONS: ReadonlyArray<{
  key: string;
  email: string;
}> = [
  { key: "emailHeader.quebecDocsRegion.quebec", email: "Info.Quebec@forces.gc.ca" },
  { key: "emailHeader.quebecDocsRegion.montreal", email: "Info.Montreal@forces.gc.ca" },
  { key: "emailHeader.quebecDocsRegion.sherbrooke", email: "Info.Sherbrooke@forces.gc.ca" },
  { key: "emailHeader.quebecDocsRegion.chicoutimi", email: "Info.Chicoutimi@forces.gc.ca" },
  { key: "emailHeader.quebecDocsRegion.rimouski", email: "Info.Rimouski@forces.gc.ca" },
];

// @temporary-portal-offline — Markers for safe detection & stripping during task merges
const QUEBEC_DOCS_START_MARKER = "<!-- START_QUEBEC_DOCS_NOTICE -->";
const QUEBEC_DOCS_END_MARKER = "<!-- END_QUEBEC_DOCS_NOTICE -->";

/**
 * @temporary-portal-offline
 * Recruiter email-bank scenarios that explicitly request the applicant to send documents or photos.
 */
export const DOC_REQUEST_SCENARIO_IDS = new Set<string>([
  "verification_depot_releves_cmr",
  "inadmissibilite_scolarite",
  "parental_consent_required",
  "demande_docs_pfor_civil",
]);

function resolveHeaderDictText(
  key: string,
  lang: AppLang,
  i18n?: TranslationService,
): string {
  if (i18n?.tLang) {
    const val = i18n.tLang(key, lang);
    if (val && val !== key) return val;
  }
  const dict = lang === "en" ? EMAILS_SUBJECTS_HEADERS_EN : EMAILS_SUBJECTS_HEADERS_FR;
  return dict[key] || EMAILS_SUBJECTS_HEADERS_FR[key] || "";
}

// @temporary-portal-offline
export function hasPortalInactiveNotice(content: string): boolean {
  if (!content) return false;
  return (
    content.includes("Le portail du postulant est actuellement inactif et inaccessible") ||
    content.includes("The applicant portal is currently inactive and inaccessible")
  );
}

// @temporary-portal-offline
export function stripPortalInactiveNotice(content: string, isHtml: boolean): string {
  if (!content) return "";
  if (isHtml) {
    return content
      .replace(
        /<p[^>]*>[\s\S]*?(?:Le portail du postulant est actuellement inactif et inaccessible|The applicant portal is currently inactive and inaccessible)[\s\S]*?<\/p>\s*/gi,
        "",
      )
      .trim();
  }
  return content
    .replace(
      /(?:Le portail du postulant est actuellement inactif et inaccessible[^\n]*\n*|The applicant portal is currently inactive and inaccessible[^\n]*\n*)/gi,
      "",
    )
    .trim();
}

// @temporary-portal-offline
export function getPortalInactiveNotice(
  lang: AppLang,
  isHtml: boolean,
  i18n?: TranslationService,
): string {
  if (!PORTAL_OFFLINE_MODE) return "";
  const fallback = lang === "fr" ? PORTAL_NOTICE_FR : PORTAL_NOTICE_EN;
  const text = resolveHeaderDictText("emailHeader.portalInactiveNotice", lang, i18n) || fallback;

  if (isHtml) {
    return `<p style="font-weight: bold; background-color: #fdba74; mso-highlight: #fdba74; color: #000000; padding: 10px 12px; margin-bottom: 16px; border-left: 4px solid #ea580c; border-radius: 4px;"><strong>${text}</strong></p>\n`;
  }
  return `${text}\n\n`;
}

/**
 * @temporary-portal-offline
 * Returns true only when portal offline mode is active, the user is in the Recruiter role,
 * and the selected AOR is Quebec.
 */
export function isQuebecRecruiterOfflineMode(ctx: any): boolean {
  if (!PORTAL_OFFLINE_MODE) return false;
  if (typeof ctx?.selectedRole === "function" && ctx.selectedRole() !== "recruiter") {
    return false;
  }
  const aor = ctx?.aorService?.selectedAor?.();
  return aor === "quebec";
}

// @temporary-portal-offline
export function hasQuebecDocsEmailNotice(content: string): boolean {
  if (!content) return false;
  return (
    content.includes(QUEBEC_DOCS_START_MARKER) ||
    content.includes("Info.Quebec@forces.gc.ca") ||
    content.includes("Nous vous invitons à faire parvenir tous les documents par courriel à l’adresse correspondant à votre région") ||
    content.includes("We invite you to send all documents by email to the address corresponding to your region")
  );
}

// @temporary-portal-offline
export function stripQuebecDocsEmailNotice(content: string, isHtml: boolean): string {
  if (!content) return "";
  if (isHtml) {
    let cleaned = content.replace(
      /<!-- START_QUEBEC_DOCS_NOTICE -->[\s\S]*?<!-- END_QUEBEC_DOCS_NOTICE -->\s*/gi,
      "",
    );
    cleaned = cleaned.replace(
      /<div[^>]*>[\s\S]*?(?:Nous vous invitons à faire parvenir tous les documents par courriel|We invite you to send all documents by email)[\s\S]*?Info\.Rimouski@forces\.gc\.ca[\s\S]*?<\/div>\s*/gi,
      "",
    );
    return cleaned.trim();
  }

  return content
    .replace(
      /(?:Nous vous invitons à faire parvenir tous les documents par courriel à l’adresse correspondant à votre région[\s\S]*?Info\.Rimouski@forces\.gc\.ca\n*|We invite you to send all documents by email to the address corresponding to your region[\s\S]*?Info\.Rimouski@forces\.gc\.ca\n*)/gi,
      "",
    )
    .trim();
}

/**
 * @temporary-portal-offline
 * Renders the Quebec AOR regional email notice instructing applicants where to email documents.
 */
export function getQuebecDocsEmailNotice(
  lang: AppLang,
  isHtml: boolean,
  i18n?: TranslationService,
  customIntro?: string,
): string {
  if (!PORTAL_OFFLINE_MODE) return "";
  const intro = customIntro || resolveHeaderDictText("emailHeader.quebecDocsRegionalIntro", lang, i18n);
  const sep = lang === "fr" ? " : " : ": ";
  const lines = QUEBEC_DOCS_EMAIL_REGIONS.map(({ key, email }) => {
    const label = resolveHeaderDictText(key, lang, i18n);
    if (isHtml) {
      return `${label}${sep}<a href="mailto:${email}" style="color: #2563eb; text-decoration: underline;">${email}</a>`;
    }
    return `${label}${sep}${email}`;
  });

  if (isHtml) {
    return (
      `${QUEBEC_DOCS_START_MARKER}` +
      `<div style="background-color: #eff6ff; border-left: 4px solid #2563eb; padding: 10px 12px; margin: 14px 0; border-radius: 4px; color: #000000;">` +
      `<p style="margin: 0 0 8px 0;"><strong>${intro}</strong></p>` +
      `<p style="margin: 0; line-height: 1.5;">${lines.join("<br>")}</p>` +
      `</div>` +
      `${QUEBEC_DOCS_END_MARKER}\n`
    );
  }

  return `${intro}\n\n${lines.join("\n")}\n\n`;
}

const EDUCATION_NON_DOC_REASON_IDS = new Set<string>([
  "educ_non_admissible",
  "educ_tdg",
  "educ_aec",
]);

const FORM_DOC_REQUEST_REASON_IDS = new Set<string>([
  "emp_incomp_e",
  "emp_incomp_f",
  "emp_incomp_h",
]);

const PARENTAL_CONSENT_DOC_NAMES = new Set<string>([
  "Pièce d'identité du parent",
  "Égoportrait (Selfie) du parent avec pièce d'identité",
]);

const PARENTAL_CONSENT_DOC_REASON_IDS = new Set<string>([
  "emp_nom_parent",
  "parent_doc_invalide",
]);

function doesTaskItemRequestDocuments(
  task: Task,
  item: { doc: DocumentItem; reason: RejectionReason },
): boolean {
  const taskName = task.nameFr;

  if (taskName.startsWith("Pièce d'identité avec photo")) {
    return true;
  }
  if (taskName.startsWith("Certificat de naissance canadien")) {
    return true;
  }
  if (taskName.startsWith("Relevés de notes et diplômes")) {
    return !EDUCATION_NON_DOC_REASON_IDS.has(item.reason.id);
  }
  if (taskName.includes("Documents Supplémentaires")) {
    return item.reason.id !== "doc_supp_service_anterieur_fac";
  }
  if (taskName === "Consentement du parent - tuteur") {
    return (
      PARENTAL_CONSENT_DOC_NAMES.has(item.doc.nameFr) ||
      PARENTAL_CONSENT_DOC_REASON_IDS.has(item.reason.id)
    );
  }
  if (taskName === "Formulaire de demande d'emploi dans les Forces armées canadiennes") {
    return FORM_DOC_REQUEST_REASON_IDS.has(item.reason.id);
  }
  if (taskName === "Questionnaire médical - DND 4585") {
    return item.reason.id === "medq_mauvais_format";
  }
  return false;
}

function doesTaskNotCompletedRequestDocuments(task: Task): boolean {
  const taskName = task.nameFr;
  return (
    taskName.startsWith("Pièce d'identité avec photo") ||
    taskName.startsWith("Certificat de naissance canadien") ||
    taskName.startsWith("Relevés de notes et diplômes")
  );
}

/**
 * @temporary-portal-offline
 * Checks whether a categorized set of task rejections asks the applicant to submit documents or photos.
 */
export function doesCategorizedRejectionRequestDocs(
  context: any,
  categorized: CategorizedRejections | null,
): boolean {
  if (!categorized) return false;
  const notCompletedKeys: Set<string> = context?.taskNotCompletedKeys?.() ?? new Set<string>();

  for (const [task, items] of categorized.additionalDocTasks.entries()) {
    if (items.some((item) => doesTaskItemRequestDocuments(task, item))) {
      return true;
    }
  }

  for (const map of [categorized.normalTasks, categorized.confirmationTasks]) {
    for (const [task, items] of map.entries()) {
      if (notCompletedKeys.has(task.nameFr) && doesTaskNotCompletedRequestDocuments(task)) {
        return true;
      }
      if (items.some((item) => doesTaskItemRequestDocuments(task, item))) {
        return true;
      }
    }
  }

  return false;
}

/**
 * @temporary-portal-offline
 * Checks whether non-mandatory tasks included in a compliant dossier email ask for documents or photos.
 */
export function doesTaskListRequestDocuments(
  tasks: { task: Task; items: { doc: DocumentItem; reason: RejectionReason }[]; notCompleted: boolean }[],
): boolean {
  return tasks.some(
    ({ task, items, notCompleted }) =>
      (notCompleted && doesTaskNotCompletedRequestDocuments(task)) ||
      items.some((item) => doesTaskItemRequestDocuments(task, item)),
  );
}
