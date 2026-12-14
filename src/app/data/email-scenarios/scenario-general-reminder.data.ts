import { PORTAL_CANDIDATE_URL } from '../app-links.data';
import { PORTAL_OFFLINE_MODE } from '../portal-status.config';
import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

// @temporary-portal-offline
const portalHtmlFr = PORTAL_OFFLINE_MODE
  ? ''
  : `\n        <p>Rendez-vous sur votre portail pour les compléter : <a href="${PORTAL_CANDIDATE_URL}">${PORTAL_CANDIDATE_URL}</a></p>`;
const portalHtmlEn = PORTAL_OFFLINE_MODE
  ? ''
  : `\n        <p>Please log in to your portal to complete them: <a href="${PORTAL_CANDIDATE_URL}">${PORTAL_CANDIDATE_URL}</a></p>`;
const portalTextFr = PORTAL_OFFLINE_MODE
  ? ''
  : `\n\nRendez-vous sur votre portail pour les compléter : ${PORTAL_CANDIDATE_URL}`;
const portalTextEn = PORTAL_OFFLINE_MODE
  ? ''
  : `\n\nPlease log in to your portal to complete them: ${PORTAL_CANDIDATE_URL}`;

export const SCENARIO_GENERAL_REMINDER: EmailScenario = buildBilingualScenario({
  id: "general_reminder",
  frHtml: `
        <p>Il vous reste des tâches à compléter sur votre portail de recrutement.</p>
        <p>Veuillez noter que nous attendons que vous complétiez ces tâches avant de pouvoir continuer le traitement de votre dossier.</p>
        <p>En raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.</p>${portalHtmlFr}
        <p><strong>Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.</strong></p>
  `,
  enHtml: `
        <p>You have pending tasks to complete on your recruiting portal.</p>
        <p>Please note that we are waiting for you to complete these tasks before we can continue processing your file.</p>
        <p>Due to the high volume of applications, we must prioritize the processing of files where all tasks are complete.</p>${portalHtmlEn}
        <p><strong>If you do not take any action, your file will be automatically deactivated after 30 days.</strong></p>
  `,
  frText: `
Il vous reste des tâches à compléter sur votre portail de recrutement.

Veuillez noter que nous attendons que vous complétiez ces tâches avant de pouvoir continuer le traitement de votre dossier.

En raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.${portalTextFr}

Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.
  `,
  enText: `
You have pending tasks to complete on your recruiting portal.

Please note that we are waiting for you to complete these tasks before we can continue processing your file.

Due to the high volume of applications, we must prioritize the processing of files where all tasks are complete.${portalTextEn}

If you do not take any action, your file will be automatically deactivated after 30 days.
  `,
});
