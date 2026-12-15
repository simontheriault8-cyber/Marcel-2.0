import { JobEntry } from "../../services/jobs-data";
import { Task, DocumentItem, RejectionReason } from "../../services/recruitment-data.service";
import {
  getInapteMedicalEmailPlain,
  getInapteMedicalEmailHtml
} from "./gd-inapte-medical-email.generator";

export interface RejectionTaskItem {
  doc: DocumentItem;
  reason: RejectionReason;
}

export interface CategorizedRejections {
  normalTasks: Map<Task, RejectionTaskItem[]>;
  confirmationTasks: Map<Task, RejectionTaskItem[]>;
  additionalDocTasks: Map<Task, RejectionTaskItem[]>;
}

export function categorizeStructuredRejections(context: any): CategorizedRejections | null {
  const structure = context.getStructuredRejections();
  if (structure.size === 0 && !context.forceGeneralReminder()) {
    return null;
  }

  const normalTasks = new Map<Task, RejectionTaskItem[]>();
  const confirmationTasks = new Map<Task, RejectionTaskItem[]>();
  const additionalDocTasks = new Map<Task, RejectionTaskItem[]>();

  for (const [task, items] of structure.entries()) {
    const normalItems = items.filter((i: RejectionTaskItem) => !i.reason.isConfirmation && !i.reason.isAdditionalDoc);
    const confItems = items.filter((i: RejectionTaskItem) => i.reason.isConfirmation && !i.reason.isAdditionalDoc);
    const addItems = items.filter((i: RejectionTaskItem) => i.reason.isAdditionalDoc);

    if (normalItems.length > 0 || context.taskNotCompletedKeys().has(task.nameFr)) {
      normalTasks.set(task, normalItems);
    }
    if (confItems.length > 0) {
      confirmationTasks.set(task, confItems);
    }
    if (addItems.length > 0) {
      additionalDocTasks.set(task, addItems);
    }
  }

  return { normalTasks, confirmationTasks, additionalDocTasks };
}

export function groupItemsByDocument(items: RejectionTaskItem[]): Map<DocumentItem, RejectionTaskItem[]> {
  const grouped = new Map<DocumentItem, RejectionTaskItem[]>();
  for (const item of items) {
    if (!grouped.has(item.doc)) grouped.set(item.doc, []);
    grouped.get(item.doc)!.push(item);
  }
  return grouped;
}

export function splitAdditionalDocs(
  context: any,
  additionalDocTasks: Map<Task, RejectionTaskItem[]>
): {
  generalAddDocs: { doc: DocumentItem; docItems: RejectionTaskItem[] }[];
  occupSpecificDocs: { doc: DocumentItem; docItems: RejectionTaskItem[] }[];
} {
  const generalAddDocs: { doc: DocumentItem; docItems: RejectionTaskItem[] }[] = [];
  const occupSpecificDocs: { doc: DocumentItem; docItems: RejectionTaskItem[] }[] = [];

  for (const [, items] of additionalDocTasks.entries()) {
    const groupedItems = groupItemsByDocument(items);
    for (const [doc, docItems] of groupedItems.entries()) {
      if (context.isSubsidizedDoc(doc) || context.isTaskBasedAdditionalDoc(doc)) {
        generalAddDocs.push({ doc, docItems });
      } else {
        occupSpecificDocs.push({ doc, docItems });
      }
    }
  }

  return { generalAddDocs, occupSpecificDocs };
}

export function buildJobDocsMap(
  context: any,
  occupSpecificDocs: { doc: DocumentItem; docItems: RejectionTaskItem[] }[],
  isFr: boolean
): Map<JobEntry, string[]> {
  const jobs: JobEntry[] = context.getDossierJobObjects();
  const jobDocsMap = new Map<JobEntry, string[]>();

  for (const job of jobs) {
    const reqs: string[] = [];
    for (const { doc, docItems } of occupSpecificDocs) {
      if (context.isAdditionalDocRequiredForJob(doc.nameFr, job.id)) {
        const isSelectedForJob = docItems.some((item) =>
          context.isJobReasonSelected(job, doc, item.reason)
        );
        if (isSelectedForJob) {
          const detail = context.getJobSpecificDocText(job.id, doc.nameFr, isFr);
          if (detail && !reqs.includes(detail)) {
            reqs.push(detail);
          }
        }
      }
    }
    if (reqs.length > 0) {
      jobDocsMap.set(job, reqs);
    }
  }

  return jobDocsMap;
}

export function getUniqueLinksForDocItems(docItems: RejectionTaskItem[], lang: 'fr' | 'en'): string[] {
  const uniqueLinks = new Set<string>();
  const result: string[] = [];
  for (const item of docItems) {
    const link = lang === 'fr' ? item.reason.linkFr : item.reason.linkEn;
    if (link && !uniqueLinks.has(link)) {
      uniqueLinks.add(link);
      result.push(link);
    }
  }
  return result;
}

export function resolveStandaloneCombinedEmail(
  context: any,
  format: 'plain' | 'html',
  ignoreMerge: boolean
): string | null {
  const isPlain = format === 'plain';

  if (!ignoreMerge && context.sharedState.includeLinkedEmail()) {
    const merged = isPlain ? context.sharedState.reoMergedEmailPlain() : context.sharedState.reoMergedEmailHtml();
    if (merged) return merged;
  }

  const tpl = context.selectedEmailBankTemplate();
  if (tpl === "demande_nav_tan") {
    return isPlain ? context.getDemandeNavTanEmailPlain() : context.getDemandeNavTanEmailHtml();
  }
  if (tpl === "demande_autorisation_cspn") {
    return isPlain ? context.getDemandeAutorisationCspnEmailPlain() : context.getDemandeAutorisationCspnEmailHtml();
  }
  if (tpl === "documents_conjoint_de_fait") {
    return isPlain ? context.getDocumentsConjointDeFaitEmailPlain() : context.getDocumentsConjointDeFaitEmailHtml();
  }
  if (tpl === "demande_sdpm_conjoint_militaire") {
    return isPlain ? context.getDemandeSdpmConjointMilitaireEmailPlain() : context.getDemandeSdpmConjointMilitaireEmailHtml();
  }
  if (tpl === "test_esom_confirmation") {
    return isPlain ? context.getTestEsomConfirmationEmailPlain() : context.getTestEsomConfirmationEmailHtml();
  }
  if (tpl === "tentative_offre_gd") {
    return isPlain ? context.getTentativeOffreGdEmailPlain() : context.getTentativeOffreGdEmailHtml();
  }
  if (tpl === "verification_dossier_cadet") {
    return isPlain ? context.getVerificationCadetEmailPlain() : context.getVerificationCadetEmailHtml();
  }
  if (tpl === "bris_bail_entreposage") {
    return isPlain ? context.getBrisBailEntreposageEmailPlain() : context.getBrisBailEntreposageEmailHtml();
  }
  if (tpl === "inapte_medical_omr") {
    return isPlain ? getInapteMedicalEmailPlain.call(context) : getInapteMedicalEmailHtml.call(context);
  }
  // @temporary-portal-offline
  if (tpl === "postulant_papier") {
    return isPlain ? context.getPostulantPapierEmailPlain() : context.getPostulantPapierEmailHtml();
  }

  const scenario = context.activeEmailScenario();
  if (scenario && (
    scenario.id === "verification_edo_vs_pfor" ||
    scenario.id === "inadmissibilite_age_57" ||
    scenario.id === "inadmissibilite_pr_3ans" ||
    scenario.id === "verification_depot_releves_cmr" ||
    scenario.id === "pfor_trop_jeune" ||
    scenario.id === "inadmissibilite_pfor_trop_jeune" ||
    (!context.isMedicalEvaluationActive() && !context.offreNormaleChecked() && !context.offreEtudesSubventionneesChecked() && !context.hasSelectedRejections())
  )) {
    const isRecruiter = !context.selectedRole || context.selectedRole() === "recruiter";
    return isPlain
      ? context.sharedState.getCustomizedScenarioText(scenario.bodyText, undefined, scenario.id, isRecruiter)
      : context.sharedState.getCustomizedScenarioHtml(scenario.bodyHtml, undefined, scenario.id, isRecruiter);
  }

  const hasMed = context.isMedicalEvaluationActive();
  const hasPremier = context.isPremierContactActive();
  const hasFermeture = context.isAvisFermetureActive();
  const hasAnnexeQ = context.isAnnexeQActive();
  const hasOffreNorm = context.offreNormaleChecked();
  const hasOffreSub = context.offreEtudesSubventionneesChecked();
  const hasRappel = context.rappelCeremonieChecked();
  const hasRej = context.hasSelectedRejections();

  if (hasPremier && !hasFermeture && !hasMed && !hasOffreNorm && !hasOffreSub && !hasRej) {
    return isPlain ? context.getPremierContactEmailPlain() : context.getPremierContactEmailHtml();
  }
  if (hasFermeture && !hasPremier && !hasMed && !hasOffreNorm && !hasOffreSub && !hasRej) {
    return isPlain ? context.getAvisFermetureEmailPlain() : context.getAvisFermetureEmailHtml();
  }
  if (hasAnnexeQ && !hasPremier && !hasFermeture && !hasMed && !hasOffreNorm && !hasOffreSub && !hasRej) {
    return isPlain ? context.getAnnexeQEmailPlain() : context.getAnnexeQEmailHtml();
  }
  if (hasOffreNorm && !hasMed && !hasPremier && !hasFermeture && !hasRej) {
    return isPlain ? context.getOffreNormaleEmailPlain() : context.getOffreNormaleEmailHtml();
  }
  if (hasOffreSub && !hasMed && !hasPremier && !hasFermeture && !hasRej && !hasRappel) {
    return isPlain ? context.getOffreEtudesSubventionneesEmailPlain() : context.getOffreEtudesSubventionneesEmailHtml();
  }
  if (hasRappel && !hasMed && !hasPremier && !hasFermeture && !hasOffreNorm && !hasOffreSub && !hasRej) {
    return isPlain ? context.getRappelCeremonieEmailPlain() : context.getRappelCeremonieEmailHtml();
  }
  if (context.allTasksCompliant() && !hasMed && !hasPremier && !hasFermeture && !hasOffreNorm && !hasOffreSub && !hasRappel) {
    if (isPlain) {
      return context.sharedState.isPostulantPfor() ? context.getCompliantPforEmailPlain() : context.getCompliantEmailPlain();
    }
    return context.sharedState.isPostulantPfor() ? context.getCompliantPforEmailHtml() : context.getCompliantEmailHtml();
  }

  return null;
}

export function buildCombinedSections(
  context: any,
  format: 'plain' | 'html'
): { frSections: string[]; enSections: string[] } {
  const isPlain = format === 'plain';
  const frSections: string[] = [];
  const enSections: string[] = [];

  if (context.isPremierContactActive()) {
    frSections.push(isPlain ? context.getPremierContactSectionPlainFr() : context.getPremierContactSectionHtmlFr());
    enSections.push(isPlain ? context.getPremierContactSectionPlainEn() : context.getPremierContactSectionHtmlEn());
  }

  if (context.isAvisFermetureActive()) {
    frSections.push(isPlain ? context.getAvisFermetureSectionPlainFr() : context.getAvisFermetureSectionHtmlFr());
    enSections.push(isPlain ? context.getAvisFermetureSectionPlainEn() : context.getAvisFermetureSectionHtmlEn());
  }

  if (context.isAnnexeQActive()) {
    frSections.push(isPlain ? context.getAnnexeQSectionPlainFr() : context.getAnnexeQSectionHtmlFr());
    enSections.push(isPlain ? context.getAnnexeQSectionPlainEn() : context.getAnnexeQSectionHtmlEn());
  }

  if (context.isMedicalEvaluationActive()) {
    const medInfo = context.getMedicalPartsInfo();
    if (medInfo) {
      frSections.push(isPlain ? context.getMedicalSectionPlainFr(medInfo.labelFr) : context.getMedicalSectionHtmlFr(medInfo.labelFr));
      enSections.push(isPlain ? context.getMedicalSectionPlainEn(medInfo.labelEn) : context.getMedicalSectionHtmlEn(medInfo.labelEn));
    }
  }

  if (context.offreNormaleChecked()) {
    frSections.push(isPlain ? context.getOffreNormaleEmailPlain() : context.getOffreNormaleEmailHtml());
  }

  if (context.offreEtudesSubventionneesChecked()) {
    frSections.push(isPlain ? context.getOffreEtudesSubventionneesEmailPlain() : context.getOffreEtudesSubventionneesEmailHtml());
  }

  if (context.rappelCeremonieChecked()) {
    frSections.push(isPlain ? context.getRappelCeremonieSectionPlainFr() : context.getRappelCeremonieSectionHtmlFr());
    enSections.push(isPlain ? context.getRappelCeremonieSectionPlainEn() : context.getRappelCeremonieSectionHtmlEn());
  }

  if (context.allTasksCompliant()) {
    if (isPlain) {
      frSections.push(context.sharedState.isPostulantPfor() ? context.getCompliantPforEmailPlain() : context.getCompliantEmailPlain());
    } else {
      frSections.push(context.sharedState.isPostulantPfor() ? context.getCompliantPforEmailHtml() : context.getCompliantEmailHtml());
    }
  }

  if (!context.allTasksCompliant() && (context.hasSelectedRejections() || (context.forceGeneralReminder() && context.selectedRejectionKeys().size === 0))) {
    const rejFr = isPlain ? context.getRejectionPlainBodyFr() : context.getRejectionHtmlFr();
    const rejEn = isPlain ? context.getRejectionPlainBodyEn() : context.getRejectionHtmlEn();
    if (rejFr) frSections.push(rejFr);
    if (rejEn) enSections.push(rejEn);
  }

  return { frSections, enSections };
}
