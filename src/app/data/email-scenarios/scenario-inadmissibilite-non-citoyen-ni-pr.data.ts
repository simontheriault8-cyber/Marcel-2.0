import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_INADMISSIBILITE_NON_CITOYEN_NI_PR: EmailScenario = buildBilingualScenario({
  id: "inadmissibilite_non_citoyen_ni_pr",
  frHtml: `
        <p>Suite à l’analyse de votre dossier de candidature, nous constatons que vous n’êtes actuellement ni citoyen canadien ni résident permanent du Canada.</p>
        <p>Pour être admissible à un enrôlement au sein des Forces armées canadiennes (FAC), vous devez obligatoirement détenir la <strong>citoyenneté canadienne</strong> ou le statut de <strong>résident permanent</strong>. Les permis d'études, permis de travail, visas de visiteur ou demandes d'asile ne confèrent pas l'admissibilité requise pour s'enrôler.</p>
        <p>Par conséquent, nous devons procéder à la fermeture de votre dossier de candidature actuel.</p>
        <p>Dès que vous aurez obtenu la citoyenneté canadienne ou le statut de résident permanent (avec les critères de présence physique applicables), nous vous invitons à communiquer avec un centre de recrutement des Forces armées canadiennes afin de rouvrir votre dossier.</p>
        <p>Nous vous remercions de votre intérêt envers les Forces armées canadiennes et vous souhaitons du succès dans vos projets futurs.</p>
  `,
  enHtml: `
        <p>Following the review of your application file, we have determined that you are currently neither a Canadian citizen nor a permanent resident of Canada.</p>
        <p>In order to be eligible for enrolment in the Canadian Armed Forces (CAF), you must hold either <strong>Canadian citizenship</strong> or <strong>permanent resident status</strong>. Study permits, work permits, visitor visas, or refugee/asylum claims do not provide the eligibility required to enroll.</p>
        <p>As a result, we must proceed with closing your current application file.</p>
        <p>Once you have obtained Canadian citizenship or permanent resident status (along with any applicable physical presence requirements), we invite you to contact a Canadian Armed Forces recruiting centre in order to reopen your file.</p>
        <p>Thank you for your interest in the Canadian Armed Forces, and we wish you success in your future endeavors.</p>
  `,
  frText: `
Suite à l’analyse de votre dossier de candidature, nous constatons que vous n’êtes actuellement ni citoyen canadien ni résident permanent du Canada.

Pour être admissible à un enrôlement au sein des Forces armées canadiennes (FAC), vous devez obligatoirement détenir la citoyenneté canadienne ou le statut de résident permanent. Les permis d'études, permis de travail, visas de visiteur ou demandes d'asile ne confèrent pas l'admissibilité requise pour s'enrôler.

Par conséquent, nous devons procéder à la fermeture de votre dossier de candidature actuel.

Dès que vous aurez obtenu la citoyenneté canadienne ou le statut de résident permanent (avec les critères de présence physique applicables), nous vous invitons à communiquer avec un centre de recrutement des Forces armées canadiennes afin de rouvrir votre dossier.

Nous vous remercions de votre intérêt envers les Forces armées canadiennes et vous souhaitons du succès dans vos projets futurs.
  `,
  enText: `
Following the review of your application file, we have determined that you are currently neither a Canadian citizen nor a permanent resident of Canada.

In order to be eligible for enrolment in the Canadian Armed Forces (CAF), you must hold either Canadian citizenship or permanent resident status. Study permits, work permits, visitor visas, or refugee/asylum claims do not provide the eligibility required to enroll.

As a result, we must proceed with closing your current application file.

Once you have obtained Canadian citizenship or permanent resident status (along with any applicable physical presence requirements), we invite you to contact a Canadian Armed Forces recruiting centre in order to reopen your file.

Thank you for your interest in the Canadian Armed Forces, and we wish you success in your future endeavors.
  `,
});
