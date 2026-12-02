import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_PARENTAL_CONSENT_REQUIRED: EmailScenario = buildBilingualScenario({
  id: "parental_consent_required",
  frHtml: `
        <p>Nous avons procédé à l'évaluation préliminaire de vos documents de candidature. <strong>Veuillez noter que ce courriel doit être consulté avec votre parent ou tuteur légal.</strong> Afin de compléter votre dossier, nous devons obtenir la confirmation du consentement parental. Sans cette validation, nous ne pouvons légalement traiter votre dossier. Voici les deux options qui s'offrent à vous :</p>
        <ul>
          <li><strong>OPTION 1 :</strong> Veuillez nous faire parvenir une copie de votre certificat de naissance « grand format » (celui incluant le nom des parents) <strong>en pièce jointe, directement en répondant à ce courriel.</strong></li>
          <li style="margin-top: 10px;"><strong>OPTION 2 :</strong> Le parent ou le tuteur signataire doit contacter un centre de recrutement des Forces canadiennes durant les heures d'ouverture. Il doit mentionner qu'il appelle afin de confirmer verbalement son consentement parental pour votre dossier.</li>
        </ul>
        <p>En raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.</p>
        <p><strong>Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.</strong></p>
  `,
  enHtml: `
        <p>We have conducted a preliminary evaluation of your application documents. <strong>Please note that this email must be reviewed with your parent or legal guardian.</strong></p>
        <p>To complete your file, we must obtain confirmation of parental consent. Without this validation, we cannot legally process your file. Here are the two options available to you:</p>
        <ul>
          <li><strong>OPTION 1:</strong> Please provide a copy of your "long-form" birth certificate (the one listing parents' names) as an attachment, by replying directly to this email.</li>
          <li style="margin-top: 10px;"><strong>OPTION 2:</strong> The signing parent or legal guardian must contact a Canadian Forces Recruiting Centre during business hours. They must state that they are calling to verbally confirm their parental consent for your application.</li>
        </ul>
        <p>Due to the high volume of applications, we must prioritize the processing of files where all tasks are complete.</p>
        <p><strong>If you do not take any action, your file will be automatically deactivated after 30 days.</strong></p>
  `,
  frText: `
Nous avons procédé à l'évaluation préliminaire de vos documents de candidature. Veuillez noter que ce courriel doit être consulté avec votre parent ou tuteur légal. Afin de compléter votre dossier, nous devons obtenir la confirmation du consentement parental. Sans cette validation, nous ne pouvons légalement traiter votre dossier. Voici les deux options qui s'offrent à vous :

• OPTION 1 : Veuillez nous faire parvenir une copie de votre certificat de naissance « grand format » (celui incluant le nom des parents) en pièce jointe, directement en répondant à ce courriel.

• OPTION 2 : Le parent ou le tuteur signataire doit contacter un centre de recrutement des Forces canadiennes durant les heures d'ouverture. Il doit mentionner qu'il appelle afin de confirmer verbalement son consentement parental pour votre dossier.

En raison du volume élevé de candidatures, nous devons prioriser le traitement des dossiers dont toutes les tâches sont complétées.

Si vous ne prenez aucune action, votre dossier sera désactivé automatiquement après 30 jours.
  `,
  enText: `
We have conducted a preliminary evaluation of your application documents. Please note that this email must be reviewed with your parent or legal guardian.

To complete your file, we must obtain confirmation of parental consent. Without this validation, we cannot legally process your file. Here are the two options available to you:

• OPTION 1: Please provide a copy of your "long-form" birth certificate (the one listing parents' names) as an attachment, by replying directly to this email.

• OPTION 2: The signing parent or legal guardian must contact a Canadian Forces Recruiting Centre during business hours. They must state that they are calling to verbally confirm their parental consent for your application.

Due to the high volume of applications, we must prioritize the processing of files where all tasks are complete.

If you do not take any action, your file will be automatically deactivated after 30 days.
  `,
});
