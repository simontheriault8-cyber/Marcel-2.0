import { TranslationDictionary } from '../i18n.models';

export const EMAILS_REJECTIONS_FR: TranslationDictionary = {
  'empIncomp.singleIntro':
    "Veuillez vous assurer de remplir toutes les parties de la demande d'emploi, n'oubliez pas la partie {part}.",
  'empIncomp.multiIntro':
    "Veuillez vous assurer de remplir toutes les parties de la demande d'emploi, n'oubliez pas les parties {parts} :",
  'empIncomp.partLabel': 'Partie {part}',
  'empIncomp.detail.a':
    'Vous devez remplir la section 1 au complet, cocher la section 2 et remplir la section 3.',
  'empIncomp.detail.b':
    'Veuillez cocher votre choix de composante, votre choix de type de membre (Membre du rang ou Officier) et écrire vos choix de métiers.',
  'empIncomp.detail.c':
    "Si vous déclarez avoir déjà eu un numéro matricule, veuillez l'inscrire dans cette partie.",
  'empIncomp.detail.d':
    'Si vous avez du service antérieur, cochez la bonne organisation.',
  'empIncomp.detail.e':
    "Veuillez indiquer si vous avez déjà servi dans une armée étrangère et, si c'est le cas, sachez que nous aurons éventuellement besoin d'une preuve de libération de cette armée étrangère.",
  'empIncomp.detail.f':
    "Cochez votre plus haut niveau d'éducation réussi au Canada ou à l'étranger. Sachez que nous aurons aussi besoin de tous vos relevés de notes et diplômes pour évaluer votre admissibilité. Vous nous les transmettrez dans une autre tâche si ce n'est pas déjà fait.",
  'empIncomp.detail.g':
    'Veuillez cocher les cases qui sont applicables à votre situation.',
  'empIncomp.detail.h':
    "L'un de vos parents ou un tuteur légal doit remplir cette partie en plus de nous envoyer des photos d'une pièce d'identité et d'un égoportrait (selfie) avec la même pièce d'identité si ce n'est pas déjà fait.",
  'secIncomp.withReason':
    'Le formulaire est incomplet pour la raison suivante : {reason} Veuillez le compléter à nouveau dans votre portail.',
  'citoyennete.nameMismatchLabel': 'Nom du postulant ne correspond pas',
  'citoyennete.nameMismatchInstruction':
    'Votre nom sur votre {docName} ne correspond pas à votre nom dans notre dossier. Veuillez répondre à ce courriel pour expliquer la raison et, si vous avez effectué un changement de nom, veuillez fournir une preuve officielle jointe à votre réponse.',
  'taskNotCompleted.headline':
    "Vous n'avez pas complété cette tâche sur votre portail.",
  'taskNotCompleted.defaultInstruction':
    'Veuillez vous connecter à votre portail et la compléter.',
  'taskNotCompleted.photoIdInstruction':
    "Vous devez fournir une photo du devant et du derrière de votre pièce d'identité avec photo émise par le gouvernement canadien. Vous devez aussi fournir une photo de vous qui tenez cette même pièce d'identité près de votre visage de façon à ce que votre visage et la pièce d'identité soient clairs et lisibles.",
  'medqExpire.label': 'Expiré',
  'medqExpire.instruction':
    'Le questionnaire médical (DND 4585) est expiré. Veuillez compléter un nouveau questionnaire médical dans votre portail.',
  'passSigManq.label': 'Signature manquante',
  'passSigManq.instruction':
    "Votre passeport n'est pas signé et ne peut donc pas être accepté comme pièce d'identité valide. Veuillez le signer et téléverser une nouvelle photo dans votre portail ou téléverser une photo d'une autre pièce d'identité avec photo émise par le gouvernement canadien.",
  'selfieIncomplet.label': 'Photo incomplète ou partiellement incomplète',
  'selfieIncomplet.instruction':
    "Votre égoportrait est incomplet ou obstrué. Nous ne pouvons pas voir soit votre visage, soit votre pièce d'identité. Veuillez reprendre une photo en vous assurant qu'elle soit claire, que nous puissions voir votre visage en entier, bien éclairé, et que votre pièce d'identité soit lisible. Téléversez cette nouvelle photo sur votre portail.",
  'selfieExpire.label': "Pièce d'identité expirée",
  'selfieExpire.instruction':
    "La pièce d'identité utilisée pour votre égoportrait est expirée. Veuillez prendre une nouvelle photo de vous tenant une pièce d'identité valide et assurez-vous que ce soit la même pièce d'identité fournie.",
};

export const EMAILS_REJECTIONS_EN: TranslationDictionary = {
  'empIncomp.singleIntro':
    'Please make sure to complete all parts of the employment application form; do not forget Part {part}.',
  'empIncomp.multiIntro':
    'Please make sure to complete all parts of the employment application form; do not forget Parts {parts}:',
  'empIncomp.partLabel': 'Part {part}',
  'empIncomp.detail.a':
    'You must complete Section 1 in full, check Section 2, and complete Section 3.',
  'empIncomp.detail.b':
    'Please check your component choice, your member type (Non-Commissioned Member or Officer), and write your occupation choices.',
  'empIncomp.detail.c':
    'If you declare that you have previously had a service number, please enter it in this part.',
  'empIncomp.detail.d':
    'If you have prior service, check the appropriate organization.',
  'empIncomp.detail.e':
    'Please indicate whether you have ever served in a foreign military and, if so, please note that we will eventually need proof of release from that foreign military.',
  'empIncomp.detail.f':
    'Check your highest level of education completed in Canada or abroad. Please note that we will also need all of your transcripts and diplomas to assess your eligibility. You will submit them to us in another task if you have not already done so.',
  'empIncomp.detail.g':
    'Please check the boxes that apply to your situation.',
  'empIncomp.detail.h':
    'One of your parents or a legal guardian must complete this part, in addition to sending us photos of an ID document and a selfie holding the same ID document if you have not already done so.',
  'secIncomp.withReason':
    'The form is incomplete for the following reason: {reason} Please complete it again in your portal.',
  'citoyennete.nameMismatchLabel': 'Applicant name mismatch',
  'citoyennete.nameMismatchInstruction':
    'Your name on your {docName} does not match your name in our file. Please reply to this email to explain the reason and, if you have changed your name, please attach official proof to your reply.',
  'taskNotCompleted.headline':
    'You have not completed this task on your portal.',
  'taskNotCompleted.defaultInstruction':
    'Please log in to your portal and complete it.',
  'taskNotCompleted.photoIdInstruction':
    'You must provide a photo of the front and back of your Canadian government-issued photo ID. You must also provide a photo of yourself holding this same ID next to your face so that both your face and the ID are clear and legible.',
  'medqExpire.label': 'Expired',
  'medqExpire.instruction':
    'The medical questionnaire (DND 4585) has expired. Please complete a new medical questionnaire in your portal.',
  'passSigManq.label': 'Missing signature',
  'passSigManq.instruction':
    'Your passport is not signed and therefore cannot be accepted as valid identification. Please sign it and upload a new photo to your portal, or upload a photo of another Canadian government-issued photo ID.',
  'selfieIncomplet.label': 'Incomplete or partially incomplete photo',
  'selfieIncomplet.instruction':
    'Your selfie is incomplete or obstructed. We cannot see either your face or your ID. Please retake a photo, making sure it is clear, that we can see your entire face well lit, and that your ID is legible. Upload this new photo to your portal.',
  'selfieExpire.label': 'Expired ID',
  'selfieExpire.instruction':
    'The ID used for your selfie is expired. Please take a new photo of yourself holding a valid ID and make sure it is the same ID provided.',
};
