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

export function getCombinedRawHtmlString(this: any, ignoreMerge: boolean = false): string {
  const standalone = resolveStandaloneCombinedEmail(this, 'html', ignoreMerge);
  if (standalone !== null) return standalone;

  const { frSections, enSections } = buildCombinedSections(this, 'html');
  if (frSections.length === 0) return "";

  const isEn = this.i18n?.isEn ? this.i18n.isEn() : (this.i18n?.lang?.() === 'en');
  const noticeFr = !hasPortalInactiveNotice(frSections[0]) ? getPortalInactiveNotice('fr', true, this.i18n) : '';
  const noticeEn = (enSections.length > 0 && !hasPortalInactiveNotice(enSections[0])) ? getPortalInactiveNotice('en', true, this.i18n) : '';
  let html = `<div style="font-family: Calibri, sans-serif; font-size: 11pt; color: #000;">`;
  if (isEn) {
    html += `<p><span style="background-color: yellow;">Un message en français suivra.</span></p>${noticeEn}<p>Hello,</p>`;
    html += enSections.join('<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 20px 0;">');
    html += `<p>` + this.getHtmlSignatureEn() + `</p>`;

    html += `<hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;">${noticeFr}<p>Bonjour,</p>`;
    html += frSections.join('<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 20px 0;">');
    html += `<p>` + this.getHtmlSignatureFr() + `</p>`;
  } else {
    html += `<p><span style="background-color: yellow;">English message will follow.</span></p>${noticeFr}<p>Bonjour,</p>`;
    html += frSections.join('<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 20px 0;">');
    html += `<p>` + this.getHtmlSignatureFr() + `</p>`;

    html += `<hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;">${noticeEn}<p>Hello,</p>`;
    html += enSections.join('<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 20px 0;">');
    html += `<p>` + this.getHtmlSignatureEn() + `</p>`;
  }

  html += `</div>`;
  return html;
}

export function getRejectionHtmlFr(this: any): string {
  const categorized = categorizeStructuredRejections(this);
  if (!categorized) return "";

  const { normalTasks, confirmationTasks, additionalDocTasks } = categorized;
  let html = "";

  if (normalTasks.size > 0) {
    html += `<p>Nous avons procédé à l'évaluation de vos documents. Bien que votre dossier progresse, certains éléments ne sont pas conformes et nécessitent des corrections de votre part pour nous permettre de poursuivre le traitement.</p>`;
    html += `<p>Les tâches suivantes vous ont été réattribuées :</p>`;
    html += `<ul style="margin-top: 0; padding-left: 20px;">`;
    for (const [task, items] of normalTasks.entries()) {
      html += `<li style="margin-bottom: 15px;"><span style="text-decoration: underline; font-weight: bold;">${task.nameFr}</span>`;
      html += `<ul style="margin-top: 5px; list-style-type: circle; padding-left: 20px;">`;
      if (this.taskNotCompletedKeys().has(task.nameFr)) {
        const notComp = getTaskNotCompletedInstructions(this, task, 'fr');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="color: #FF0000; font-weight: bold;">${notComp.headline}</span>`;
        for (const instr of notComp.instructions) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        html += `</li>`;
      }
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'fr');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameFr} : <span style="color: #FF0000;">${labelsStr}</span></strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
      html += `</ul></li>`;
    }
    html += `</ul>`;
    html += `<p>En raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.</p>`;
    // @temporary-portal-offline
    if (!PORTAL_OFFLINE_MODE) {
      html += `<p>Rendez-vous sur votre portail pour les compléter : <a href="${PORTAL_CANDIDATE_URL}">${PORTAL_CANDIDATE_URL}</a></p>`;
    }
  }

  if (confirmationTasks.size > 0) {
    if (normalTasks.size > 0) {
      html += `<p>De plus, nous avons besoin d'une confirmation de votre part. Veuillez répondre directement à ce courriel avec les informations demandées pour l'élément suivant :</p>`;
    } else {
      html += `<p>Afin de poursuivre le traitement de votre dossier, nous avons besoin d'une confirmation de votre part. Veuillez répondre directement à ce courriel avec les informations demandées pour l'élément suivant :</p>`;
    }
    html += `<ul style="margin-top: 0; padding-left: 20px;">`;
    for (const [, items] of confirmationTasks.entries()) {
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'fr');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameFr} : <span style="color: #FF0000;">${labelsStr}</span></strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
    }
    html += `</ul>`;
  }

  if (additionalDocTasks.size > 0) {
    const dossierJobsFr = this.getDossierJobsSummaryTextFr();
    const { generalAddDocs, occupSpecificDocs } = splitAdditionalDocs(this, additionalDocTasks);

    if (normalTasks.size > 0 || confirmationTasks.size > 0) {
      html += `<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 15px 0;">`;
    }

    if (generalAddDocs.length > 0) {
      html += `<p>Afin de compléter l'évaluation de votre demande d'emploi, nous aurons besoin de document(s) supplémentaire(s) :</p>`;
      html += `<ul style="margin-top: 0; padding-left: 20px;">`;
      for (const { doc, docItems } of generalAddDocs) {
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameFr}</strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'fr', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'fr')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
      html += `</ul>`;
    }

    const jobDocsMapFr = buildJobDocsMap(this, occupSpecificDocs, true);
    if (jobDocsMapFr.size > 0) {
      const selectedJobsFr = Array.from(jobDocsMapFr.keys()).map(j => `${j.title} (${j.id})`).join(', ');
      const jobsHeaderTextFr = selectedJobsFr || dossierJobsFr;
      html += `<p style="margin-top: 15px; font-weight: bold; color: #000000;">Afin d'évaluer votre dossier pour le(s) métier(s) sélectionné(s) (${jobsHeaderTextFr}), vous devez nous fournir le(s) document(s) supplémentaire(s) suivant(s) ou une(des) preuve(s) que vous remplissez la(les) condition(s) suivante(s) en réponse directe à ce courriel :</p>`;
      html += `<ul style="margin-top: 5px; list-style-type: disc; padding-left: 20px;">`;
      for (const [job, reqs] of jobDocsMapFr.entries()) {
        html += `<li style="margin-bottom: 8px;"><strong>Pour ${job.id} - ${job.title} :</strong> <span style="background-color: yellow; padding: 0 2px;">` + reqs.join(", ") + `</span></li>`;
      }
      html += `</ul>`;
    }
  }

  if (this.forceGeneralReminder()) {
    html += `<p>Veuillez également vous assurer de compléter les autres tâches manquantes sur votre portail.</p>`;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(this) && doesCategorizedRejectionRequestDocs(this, categorized)) {
    html += getQuebecDocsEmailNotice('fr', true, this.i18n);
  }

  html += `<p><strong>Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.</strong></p>`;

  return `<!-- START_TASK_BODY_FR -->${html}<!-- END_TASK_BODY_FR -->`;
}

export function getRejectionHtmlEn(this: any): string {
  const categorized = categorizeStructuredRejections(this);
  if (!categorized) return "";

  const { normalTasks, confirmationTasks, additionalDocTasks } = categorized;
  let html = "";

  if (normalTasks.size > 0) {
    html += `<p>We have evaluated your documents. While your application is progressing, some items are not compliant and require corrections on your part to allow us to continue processing.</p>`;
    html += `<p>The following tasks have been reassigned to you:</p>`;
    html += `<ul style="margin-top: 0; padding-left: 20px;">`;
    for (const [task, items] of normalTasks.entries()) {
      html += `<li style="margin-bottom: 15px;"><span style="text-decoration: underline; font-weight: bold;">${task.nameEn}</span>`;
      html += `<ul style="margin-top: 5px; list-style-type: circle; padding-left: 20px;">`;
      if (this.taskNotCompletedKeys().has(task.nameFr)) {
        const notComp = getTaskNotCompletedInstructions(this, task, 'en');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="color: #FF0000; font-weight: bold;">${notComp.headline}</span>`;
        for (const instr of notComp.instructions) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        html += `</li>`;
      }
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'en');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameEn} : <span style="color: #FF0000;">${labelsStr}</span></strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
      html += `</ul></li>`;
    }
    html += `</ul>`;
    html += `<p>Due to the high volume of applications, we must prioritize the processing of files where all tasks are complete.</p>`;
    // @temporary-portal-offline
    if (!PORTAL_OFFLINE_MODE) {
      html += `<p>Please log in to your portal to complete them: <a href="${PORTAL_CANDIDATE_URL}">${PORTAL_CANDIDATE_URL}</a></p>`;
    }
  }

  if (confirmationTasks.size > 0) {
    if (normalTasks.size > 0) {
      html += `<p>Furthermore, we require confirmation from you. Please reply directly to this email with the requested information for the following item:</p>`;
    } else {
      html += `<p>To continue processing your application, we require confirmation from you. Please reply directly to this email with the requested information for the following item:</p>`;
    }
    html += `<ul style="margin-top: 0; padding-left: 20px;">`;
    for (const [, items] of confirmationTasks.entries()) {
      for (const [doc, docItems] of groupItemsByDocument(items).entries()) {
        const labelsStr = formatGroupedRejectionLabels(doc, docItems, 'en');
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameEn} : <span style="color: #FF0000;">${labelsStr}</span></strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
    }
    html += `</ul>`;
  }

  if (additionalDocTasks.size > 0) {
    const dossierJobsEn = this.getDossierJobsSummaryTextEn();
    const { generalAddDocs, occupSpecificDocs } = splitAdditionalDocs(this, additionalDocTasks);

    if (normalTasks.size > 0 || confirmationTasks.size > 0) {
      html += `<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 15px 0;">`;
    }

    if (generalAddDocs.length > 0) {
      html += `<p>In order to complete the evaluation of your employment application, we will need additional document(s):</p>`;
      html += `<ul style="margin-top: 0; padding-left: 20px;">`;
      for (const { doc, docItems } of generalAddDocs) {
        html += `<li style="margin-bottom: 10px;">`;
        html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${doc.nameEn}</strong></span>`;
        for (const instr of getDocumentRejectionInstructions(this, docItems, 'en', true)) {
          html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
        }
        for (const link of getUniqueLinksForDocItems(docItems, 'en')) {
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
        html += `</li>`;
      }
      html += `</ul>`;
    }

    const jobDocsMapEn = buildJobDocsMap(this, occupSpecificDocs, false);
    if (jobDocsMapEn.size > 0) {
      const selectedJobsEn = Array.from(jobDocsMapEn.keys()).map(j => `${j.titleEn || j.title} (${j.id})`).join(', ');
      const jobsHeaderTextEn = selectedJobsEn || dossierJobsEn;
      html += `<p style="margin-top: 15px; font-weight: bold; color: #000000;">In order to evaluate your application for the selected occupation(s) (${jobsHeaderTextEn}), you must provide us with the following additional document(s) or proof that you meet the following condition(s) in direct reply to this email:</p>`;
      html += `<ul style="margin-top: 5px; list-style-type: disc; padding-left: 20px;">`;
      for (const [job, reqs] of jobDocsMapEn.entries()) {
        html += `<li style="margin-bottom: 8px;"><strong>For ${job.id} - ${job.titleEn || job.title} :</strong> <span style="background-color: yellow; padding: 0 2px;">` + reqs.join(", ") + `</span></li>`;
      }
      html += `</ul>`;
    }
  }

  if (this.forceGeneralReminder()) {
    html += `<p>Please also ensure that you complete the other missing tasks on your portal.</p>`;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(this) && doesCategorizedRejectionRequestDocs(this, categorized)) {
    html += getQuebecDocsEmailNotice('en', true, this.i18n);
  }

  html += `<p><strong>If you take no action, your file will be automatically deactivated after 30 days.</strong></p>`;

  return `<!-- START_TASK_BODY_EN -->${html}<!-- END_TASK_BODY_EN -->`;
}
