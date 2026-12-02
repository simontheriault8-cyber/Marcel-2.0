import { CHALLENGE_U_URL, CICDI_URL, CAN_ALLIANCE_URL } from '../app-links.data';
import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_EDUC_NON_ADMISSIBLE: EmailScenario = buildBilingualScenario({
  id: "educ_non_admissible",
  frHtml: `
        <p>L’évaluation des documents que vous avez fournis nous indique que vous n’êtes pas admissible à un enrôlement au sein des Forces armées canadiennes.</p>
        <p>Voici les 3 façons de répondre au critère d’entrée académique minimum :</p>
        <ul>
          <li>24 crédits de secondaire 4 ou 5 (les crédits de formation professionnelle ne sont pas acceptés dans le calcul)</li>
          <li>Diplôme d’étude professionnelles (DEP) complété.</li>
          <li>Attestation d’études de niveau secondaire (AENS)</li>
        </ul>
        <p><em>Remarque : La réussite du Test de développement général (TDG) n’est pas acceptée.</em></p>
        <p>Voici un lien qui pourrait vous être utile : <a href="${CHALLENGE_U_URL}">ChallengeU - Plateforme en ligne - Formation à distance</a></p>
        <p>Pour les études faites à l’étranger, communiquez avec un des six membres de l'Alliance canadienne des services d'évaluation de diplômes afin d’obtenir le rapport d’étude comparative avant de nous recontacter afin que nous puissions valider vos acquis scolaires.</p>
        <p>Pour obtenir de l’information additionnelle à ce sujet, consultez les liens suivants :</p>
        <ul>
          <li><a href="${CICDI_URL}">www.cicdi.ca</a></li>
          <li><a href="${CAN_ALLIANCE_URL}">${CAN_ALLIANCE_URL}</a></li>
        </ul>
        <p>Pour le moment vous ne répondez pas au critère d’entré académique minimum. Par conséquent, nous devons malheureusement procéder à la fermeture de votre dossier de candidature.</p>
        <p>Si vous répondez à ces critères un jour, vous devez appeler un centre de recrutement pour poursuivre votre demande d’enrôlement.</p>
        <p>Nous vous remercions de votre intérêt envers les Forces armées canadiennes et vous souhaitons du succès dans vos projets futurs.</p>
        <p><strong>Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.</strong></p>
  `,
  enHtml: `
        <p>The evaluation of the documents you provided indicates that you are not eligible for enrollment in the Canadian Armed Forces.</p>
        <p>Here are the 3 ways to meet the minimum academic entry requirement:</p>
        <ul>
          <li>24 credits of Secondary 4 or 5 (vocational training credits are not accepted in the calculation)</li>
          <li>Completed Diploma of Vocational Studies (DVS)</li>
          <li>Secondary School Equivalency Attestation (TENS)</li>
        </ul>
        <p><em>Note: Successful completion of the General Development Test (GDT) is not accepted.</em></p>
        <p>Here is a link that might be useful: <a href="${CHALLENGE_U_URL}">ChallengeU - Online Platform - Distance Learning</a></p>
        <p>For studies completed abroad, please contact one of the six members of the Canadian Alliance of Credential Evaluation Services to obtain a comparative evaluation report before contacting us again so we can validate your educational background.</p>
        <p>For additional information on this subject, please consult the following links:</p>
        <ul>
          <li><a href="${CICDI_URL}">www.cicdi.ca</a></li>
          <li><a href="${CAN_ALLIANCE_URL}">${CAN_ALLIANCE_URL}</a></li>
        </ul>
        <p>At the moment you do not meet the minimum academic entry requirement. Therefore, we must unfortunately close your application file.</p>
        <p>If you meet these criteria in the future, you must contact a recruiting centre to pursue your enrollment application.</p>
        <p>We thank you for your interest in the Canadian Armed Forces and wish you success in your future endeavors.</p>
        <p><strong>If you do not take any action, your file will be automatically deactivated after 30 days.</strong></p>
  `,
  frText: `
L’évaluation des documents que vous avez fournis nous indique que vous n’êtes pas admissible à un enrôlement au sein des Forces armées canadiennes.

Voici les 3 façons de répondre au critère d’entrée académique minimum :
- 24 crédits de secondaire 4 ou 5 (les crédits de formation professionnelle ne sont pas acceptés dans le calcul)
- Diplôme d’étude professionnelles (DEP) complété.
- Attestation d’études de niveau secondaire (AENS)

Remarque : La réussite du Test de développement général (TDG) n’est pas acceptée.

Voici un lien qui pourrait vous être utile : ChallengeU - Plateforme en ligne - Formation à distance (${CHALLENGE_U_URL})

Pour les études faites à l’étranger, communiquez avec un des six membres de l'Alliance canadienne des services d'évaluation de diplômes afin d’obtenir le rapport d’étude comparative avant de nous recontacter afin que nous puissions valider vos acquis scolaires.

Pour obtenir de l’information additionnelle à ce sujet, consultez les liens suivants :
- www.cicdi.ca
- ${CAN_ALLIANCE_URL}

Pour le moment vous ne répondez pas au critère d’entré académique minimum. Par conséquent, nous devons malheureusement procéder à la fermeture de votre dossier de candidature.

Si vous répondez à ces critères un jour, vous devez appeler un centre de recrutement pour poursuivre votre demande d’enrôlement.

Nous vous remercions de votre intérêt envers les Forces armées canadiennes et vous souhaitons du succès dans vos projets futurs.

Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.
  `,
  enText: `
The evaluation of the documents you provided indicates that you are not eligible for enrollment in the Canadian Armed Forces.

Here are the 3 ways to meet the minimum academic entry requirement:
- 24 credits of Secondary 4 or 5 (vocational training credits are not accepted in the calculation)
- Completed Diploma of Vocational Studies (DVS)
- Secondary School Equivalency Attestation (TENS)

Note: Successful completion of the General Development Test (GDT) is not accepted.

Here is a link that might be useful: ChallengeU - Online Platform - Distance Learning (${CHALLENGE_U_URL})

For studies completed abroad, please contact one of the six members of the Canadian Alliance of Credential Evaluation Services to obtain a comparative evaluation report before contacting us again so we can validate your educational background.

For additional information on this subject, please consult the following links:
- www.cicdi.ca
- ${CAN_ALLIANCE_URL}

At the moment you do not meet the minimum academic entry requirement. Therefore, we must unfortunately close your application file.

If you meet these criteria in the future, you must contact a recruiting centre to pursue your enrollment application.

We thank you for your interest in the Canadian Armed Forces and wish you success in your future endeavors.

If you do not take any action, your file will be automatically deactivated after 30 days.
  `,
});
