import { PORTAL_CANDIDATE_URL } from "../data/app-links.data";
import { PORTAL_OFFLINE_MODE } from "../data/portal-status.config";
import { getDocumentRejectionInstructions, formatGroupedRejectionLabels, getTaskNotCompletedInstructions } from "../helpers/rejection-instruction.helper";
import {
  categorizeStructuredRejections,
  groupItemsByDocument,
  splitAdditionalDocs,
  buildJobDocsMap,
  getUniqueLinksForDocItems,
  resolveStandaloneCombinedEmail,
  buildCombinedSections
} from "./task-rejections-shared.helper";
import { getPortalInactiveNotice, hasPortalInactiveNotice } from "../components/shared/email-blocks.helper";
import {
  doesCategorizedRejectionRequestDocs,
  getQuebecDocsEmailNotice,
  isQuebecRecruiterOfflineMode,
} from "../helpers/portal-offline-email.helper";

export function getRejectionPlainBodyFr(this: any): string {
  const categorized = categorizeStructuredRejections(this);
  if (!categorized) return "";

  const { normalTasks, confirmationTasks, additionalDocTasks } = categorized;
  let emailFr = "";

  if (normalTasks.size > 0) {
    emailFr += `Nous avons procédé à l'évaluation de vos documents. Bien que votre dossier progresse, certains éléments ne sont pas conformes et nécessitent des corrections de votre part pour nous permettre de poursuivre le traitement.\n\nLes tâches suivantes vous ont été réattribuées :`;
    for (const [task, items] of normalTasks.entries()) {
      emailFr += `\n\n• ${task.nameFr}`;
      if (this.taskNotCompletedKeys().has(task.nameFr)) {
        const notComp = getTaskNotCompletedInstructions(this, task, 'fr');
        emailFr += `\n    ◦ ${notComp.headline}`;
        for (const instr of notComp.instructions) {
          emailFr += `\n      → ${this.cleanInstructionForText(instr, '        ')}`;
        }
      }
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'fr');
        emailFr += `\n    ◦ ${doc.nameFr} : ${labelsStr}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr')) {
          emailFr += `\n      → ${this.cleanInstructionForText(instr, '        ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          emailFr += `\n      🔗 ${this.cleanInstructionForText(link, '        ')}`;
        }
      }
    }
    emailFr += `\n\nEn raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.`;
    // @temporary-portal-offline
    if (!PORTAL_OFFLINE_MODE) {
      emailFr += `\n\nRendez-vous sur votre portail pour les compléter : ${PORTAL_CANDIDATE_URL}`;
    }
  }

  if (confirmationTasks.size > 0) {
    if (normalTasks.size > 0) {
      emailFr += `\n\nDe plus, nous avons besoin d'une confirmation de votre part. Veuillez répondre directement à ce courriel avec les informations demandées pour l'élément suivant :`;
    } else {
      emailFr += `Afin de poursuivre le traitement de votre dossier, nous avons besoin d'une confirmation de votre part. Veuillez répondre directement à ce courriel avec les informations demandées pour l'élément suivant :`;
    }
    for (const [, items] of confirmationTasks.entries()) {
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'fr');
        emailFr += `\n\n• ${doc.nameFr} : ${labelsStr}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr')) {
          emailFr += `\n  → ${this.cleanInstructionForText(instr, '    ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          emailFr += `\n  🔗 ${this.cleanInstructionForText(link, '  ')}`;
        }
      }
    }
  }

  if (additionalDocTasks.size > 0) {
    const dossierJobsFr = this.getDossierJobsSummaryTextFr();
    const { generalAddDocs, occupSpecificDocs } = splitAdditionalDocs(this, additionalDocTasks);

    if (normalTasks.size > 0 || confirmationTasks.size > 0) {
      emailFr += `\n\n--------------------------------------------------`;
    }

    if (generalAddDocs.length > 0) {
      emailFr += `\n\nAfin de compléter l'évaluation de votre demande d'emploi, nous aurons besoin de document(s) supplémentaire(s) :`;
      for (const { doc, docItems } of generalAddDocs) {
        emailFr += `\n\n• ${doc.nameFr}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr')) {
          emailFr += `\n  → ${this.cleanInstructionForText(instr, '    ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          emailFr += `\n  🔗 ${this.cleanInstructionForText(link, '  ')}`;
        }
      }
    }

    const jobDocsMapFr = buildJobDocsMap(this, occupSpecificDocs, true);
    if (jobDocsMapFr.size > 0) {
      const selectedJobsFr = Array.from(jobDocsMapFr.keys()).map(j => `${j.title} (${j.id})`).join(', ');
      const jobsHeaderTextFr = selectedJobsFr || dossierJobsFr;
      emailFr += `\n\nAfin d'évaluer votre dossier pour le(s) métier(s) sélectionné(s) (${jobsHeaderTextFr}), vous devez nous fournir le(s) document(s) supplémentaire(s) suivant(s) ou une(des) preuve(s) que vous remplissez la(les) condition(s) suivante(s) en réponse directe à ce courriel :`;
      for (const [job, reqs] of jobDocsMapFr.entries()) {
        emailFr += `\n\n• Pour ${job.id} - ${job.title} : ` + reqs.join(", ");
      }
    }
  }

  if (this.forceGeneralReminder()) {
    emailFr += `\n\nVeuillez également vous assurer de compléter les autres tâches manquantes sur votre portail.`;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(this) && doesCategorizedRejectionRequestDocs(this, categorized)) {
    emailFr += `\n\n` + getQuebecDocsEmailNotice('fr', false, this.i18n).trimEnd();
  }

  emailFr += `\n\nSi vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.`;

  return emailFr;
}

export function getRejectionPlainBodyEn(this: any): string {
  const categorized = categorizeStructuredRejections(this);
  if (!categorized) return "";

  const { normalTasks, confirmationTasks, additionalDocTasks } = categorized;
  let emailEn = "";

  if (normalTasks.size > 0) {
    emailEn += `We have evaluated your documents. While your application is progressing, some items are not compliant and require corrections on your part to allow us to continue processing.\n\nThe following tasks have been reassigned to you:`;
    for (const [task, items] of normalTasks.entries()) {
      emailEn += `\n\n• ${task.nameEn}`;
      if (this.taskNotCompletedKeys().has(task.nameFr)) {
        const notComp = getTaskNotCompletedInstructions(this, task, 'en');
        emailEn += `\n    ◦ ${notComp.headline}`;
        for (const instr of notComp.instructions) {
          emailEn += `\n      → ${this.cleanInstructionForText(instr, '        ')}`;
        }
      }
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'en');
        emailEn += `\n    ◦ ${doc.nameEn} : ${labelsStr}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en')) {
          emailEn += `\n      → ${this.cleanInstructionForText(instr, '        ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          emailEn += `\n      🔗 ${this.cleanInstructionForText(link, '        ')}`;
        }
      }
    }
    emailEn += `\n\nDue to the high volume of applications, we must prioritize the processing of files where all tasks are complete.`;
    // @temporary-portal-offline
    if (!PORTAL_OFFLINE_MODE) {
      emailEn += `\n\nPlease log in to your portal to complete them: ${PORTAL_CANDIDATE_URL}`;
    }
  }

  if (confirmationTasks.size > 0) {
    if (normalTasks.size > 0) {
      emailEn += `\n\nFurthermore, we require confirmation from you. Please reply directly to this email with the requested information for the following item:`;
    } else {
      emailEn += `To continue processing your application, we require confirmation from you. Please reply directly to this email with the requested information for the following item:`;
    }
    for (const [, items] of confirmationTasks.entries()) {
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'en');
        emailEn += `\n\n• ${doc.nameEn} : ${labelsStr}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en')) {
          emailEn += `\n  → ${this.cleanInstructionForText(instr, '    ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          emailEn += `\n  🔗 ${this.cleanInstructionForText(link, '  ')}`;
        }
      }
    }
  }

  if (additionalDocTasks.size > 0) {
    const dossierJobsEn = this.getDossierJobsSummaryTextEn();
    const { generalAddDocs, occupSpecificDocs } = splitAdditionalDocs(this, additionalDocTasks);

    if (normalTasks.size > 0 || confirmationTasks.size > 0) {
      emailEn += `\n\n--------------------------------------------------`;
    }

    if (generalAddDocs.length > 0) {
      emailEn += `\n\nIn order to complete the evaluation of your employment application, we will need additional document(s):`;
      for (const { doc, docItems } of generalAddDocs) {
        emailEn += `\n\n• ${doc.nameEn}`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en')) {
          emailEn += `\n  → ${this.cleanInstructionForText(instr, '    ')}`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          emailEn += `\n  🔗 ${this.cleanInstructionForText(link, '  ')}`;
        }
      }
    }

    const jobDocsMapEn = buildJobDocsMap(this, occupSpecificDocs, false);
    if (jobDocsMapEn.size > 0) {
      const selectedJobsEn = Array.from(jobDocsMapEn.keys()).map(j => `${j.titleEn || j.title} (${j.id})`).join(', ');
      const jobsHeaderTextEn = selectedJobsEn || dossierJobsEn;
      emailEn += `\n\nIn order to evaluate your application for the selected occupation(s) (${jobsHeaderTextEn}), you must provide us with the following additional document(s) or proof that you meet the following condition(s) in direct reply to this email:`;
      for (const [job, reqs] of jobDocsMapEn.entries()) {
        emailEn += `\n\n• For ${job.id} - ${job.titleEn || job.title} : ` + reqs.join(", ");
      }
    }
  }

  if (this.forceGeneralReminder()) {
    emailEn += `\n\nPlease also ensure that you complete the other missing tasks on your portal.`;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(this) && doesCategorizedRejectionRequestDocs(this, categorized)) {
    emailEn += `\n\n` + getQuebecDocsEmailNotice('en', false, this.i18n).trimEnd();
  }

  emailEn += `\n\nIf you take no action, your file will be automatically deactivated after 30 days.`;

  return emailEn;
}

export function getCombinedPlainString(this: any, ignoreMerge: boolean = false): string {
  const standalone = resolveStandaloneCombinedEmail(this, 'plain', ignoreMerge);
  if (standalone !== null) return standalone;

  const { frSections: frBlocks, enSections: enBlocks } = buildCombinedSections(this, 'plain');
  if (frBlocks.length === 0) return "";

  const isEn = this.i18n?.isEn ? this.i18n.isEn() : (this.i18n?.lang?.() === 'en');
  const noticeFr = !hasPortalInactiveNotice(frBlocks[0]) ? getPortalInactiveNotice('fr', false, this.i18n) : '';
  const noticeEn = (enBlocks.length > 0 && !hasPortalInactiveNotice(enBlocks[0])) ? getPortalInactiveNotice('en', false, this.i18n) : '';
  let plain = '';
  if (isEn) {
    plain = `Un message en français suivra.\n\n${noticeEn}Hello,\n\n`;
    plain += enBlocks.join("\n\n--------------------------------------------------\n\n");
    plain += `\n\n` + this.getSignatureEn();

    plain += `\n\n______________________________________________________________________________\n\n${noticeFr}Bonjour,\n\n`;
    plain += frBlocks.join("\n\n--------------------------------------------------\n\n");
    plain += `\n\n` + this.getSignatureFr();
  } else {
    plain = `English message will follow.\n\n${noticeFr}Bonjour,\n\n`;
    plain += frBlocks.join("\n\n--------------------------------------------------\n\n");
    plain += `\n\n` + this.getSignatureFr();

    plain += `\n\n______________________________________________________________________________\n\n${noticeEn}Hello,\n\n`;
    plain += enBlocks.join("\n\n--------------------------------------------------\n\n");
    plain += `\n\n` + this.getSignatureEn();
  }

  return plain;
}
