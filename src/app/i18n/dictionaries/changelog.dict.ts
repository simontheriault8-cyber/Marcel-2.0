import { TranslationDictionary } from '../i18n.models';

export const CHANGELOG_FR: TranslationDictionary = {
  // Navigation & Page Chrome
  'changelog.buttonLabel': 'Mises à jour',
  'changelog.buttonTitle': "Consulter le journal des mises à jour de l'application",
  'changelog.title': 'Journal des mises à jour',
  'changelog.subtitle': "Historique des ajouts, modifications, corrections et retraits apportés à MARCEL.",
  'changelog.backBtn': 'Retour au choix de rôle',
  'changelog.footer': "MARCEL 2.0 — Historique des mises à jour",

  // Filters & Search
  'changelog.searchPlaceholder': 'Rechercher une mise à jour (mot-clé, volet, date)...',
  'changelog.clearSearch': 'Effacer la recherche',
  'changelog.filterAll': 'Tout',
  'changelog.filterAdded': 'Ajouts',
  'changelog.filterChanged': 'Modifications',
  'changelog.filterFixed': 'Corrections',
  'changelog.filterRemoved': 'Retraits',

  // Categories
  'changelog.category.added': 'Ajout',
  'changelog.category.changed': 'Modification',
  'changelog.category.fixed': 'Correction',
  'changelog.category.removed': 'Retrait',

  // Scopes
  'changelog.scope.general': 'Général',
  'changelog.scope.recruiter': 'Volet Recruteur',
  'changelog.scope.gd': 'Volet Gestionnaire de dossier',

  // Counters & Empty State
  'changelog.countSingle': '{count} entrée',
  'changelog.countPlural': '{count} entrées',
  'changelog.emptyTitle': 'Aucune mise à jour trouvée',
  'changelog.emptyDesc': "Aucune entrée ne correspond aux critères sélectionnés. Modifiez votre recherche ou réinitialisez les filtres.",
  'changelog.resetFilters': 'Réinitialiser les filtres',

  // Changelog Entries (newest first)
  'changelog.entry.2026_12_16_preview_panels_refactor.title': 'Refactorisation des panneaux Courriel & Note en sous-composants dédiés',
  'changelog.entry.2026_12_16_preview_panels_refactor.summary': "Découpage des panneaux Courriel & Note (volets Recruteur et Gestionnaire de dossier) et des contrôles d'en-tête « Postulant papier » en sous-composants autonomes pour alléger l'architecture et faciliter la maintenance, sans modification du comportement existant.",

  'changelog.entry.2026_12_16_postulant_papier_matricule_field.title': 'Ajout du champ de numéro de matricule pour le courriel « Postulant papier »',
  'changelog.entry.2026_12_16_postulant_papier_matricule_field.summary': "Ajout d'un champ « Matricule » dans l'en-tête du panneau Courriel & Note (volets Recruteur et Gestionnaire de dossier, AOR de Québec) afin de remplir automatiquement le numéro de matricule directement dans le point 2 du courriel « Postulant papier », et retrait de la mention en haut du courriel, en français et en anglais.",

  'changelog.entry.2026_12_15_pfor_attentes_truthful_note.title': 'Correction de la note au registre en gestion des attentes PFOR',
  'changelog.entry.2026_12_15_pfor_attentes_truthful_note.summary': "Lorsqu'au moins un métier au dossier est en gestion des attentes (PFOR), la note au registre reflète désormais fidèlement la situation réelle de chaque métier au dossier, tout comme le courriel (places disponibles comblées ou traitement fermé pour les métiers en gestion des attentes, ainsi que les motifs d'inadmissibilité réels comme le domaine d'admission au CMR, l'âge, la citoyenneté, les limitations médicales ou les tests supplémentaires pour chaque métier), en français et en anglais.",

  'changelog.entry.2026_12_15_postulant_papier_email.title': "Ajout du courriel « Postulant papier » (SEAF / QDrogue) pour l'AOR de Québec",
  'changelog.entry.2026_12_15_postulant_papier_email.summary': "Dans le cadre de la panne temporaire du portail pour l'AOR de Québec, ajout d'un nouveau modèle « Postulant papier (SEAF / QDrogue) » dans la banque de courriels des volets Recruteur et Gestionnaire de dossier, avec une case à cocher dans l'en-tête du panneau pour inclure ou exclure le questionnaire sur la consommation de drogues (QDrogue) et ajuster automatiquement la note au registre, en français et en anglais.",

  'changelog.entry.2026_12_15_pfor_compliant_note_task_4_5.title': 'Ajout de « tâche 4.5 attribuée » dans la note PFOR conforme',
  'changelog.entry.2026_12_15_pfor_compliant_note_task_4_5.summary': 'Pour un dossier PFOR tout conforme, ajout de la mention « tâche 4.5 attribuée » juste avant le Tag CCM dans la note générée, en français et en anglais.',

  'changelog.entry.2026_12_14_quebec_offline_merged_regional_email.title': 'Fusion du paragraphe des prochaines étapes avec les courriels régionaux (AOR Québec)',
  'changelog.entry.2026_12_14_quebec_offline_merged_regional_email.summary': "En mode portail hors ligne dans l'AOR de Québec (volet Recruteur), fusion temporaire du paragraphe des prochaines étapes et de la conclusion des courriels de réorientation et PFOR avec la liste des adresses courriel régionales, en remplaçant l'invitation à répondre directement au courriel par l'envoi à l'adresse courriel de la région, en français et en anglais.",

  'changelog.entry.2026_12_14_remove_portal_link_sentences.title': 'Retrait temporaire des phrases avec le lien du portail dans les courriels',
  'changelog.entry.2026_12_14_remove_portal_link_sentences.summary': "Pendant que le portail du postulant est hors ligne, retrait temporaire dans l'ensemble des courriels (tâches, réorientation, dossiers conformes, rappels, premier contact et évaluation médicale) des phrases invitant les postulants à se rendre sur leur portail avec le lien de connexion, en français et en anglais.",

  'changelog.entry.2026_12_14_pfor_experience_panel_visibility_fix.title': "Correction de l'affichage du panneau Expérience en réorientation PFOR",
  'changelog.entry.2026_12_14_pfor_experience_panel_visibility_fix.summary': "Correction d'un problème d'affichage empêchant l'apparition du panneau Expérience et des pastilles de tests supplémentaires (ECE, ESOM, CEOPM et CSPN) dans l'onglet de réorientation PFOR et en mode Postulant PFOR lorsque des métiers concernés sont sélectionnés au dossier.",

  'changelog.entry.2026_12_14_pfor_extra_tests_experience_panel.title': 'Affichage du panneau Expérience et des tests supplémentaires en réorientation PFOR',
  'changelog.entry.2026_12_14_pfor_extra_tests_experience_panel.summary': "Dans l'onglet de réorientation PFOR, ajout automatique du panneau Expérience avec les pastilles des tests supplémentaires correspondants (ECE, ESOM, CEOPM et CSPN) dès qu'un métier concerné est sélectionné dans les choix de métiers actuels au dossier, avec intégration complète dans l'évaluation d'admissibilité, les notes et les courriels.",

  'changelog.entry.2026_12_14_citizenship_missing_from_file_reasons.title': "Ajout du motif « Inexistant au dossier » pour les preuves de citoyenneté et de résidence permanente",
  'changelog.entry.2026_12_14_citizenship_missing_from_file_reasons.summary': "Ajout du motif de rejet « Inexistant au dossier » pour les documents Certificat de naissance, Certificat de citoyenneté et Carte de résident permanent, avec instructions aux postulants et notes de registre en français et en anglais.",

  'changelog.entry.2026_12_14_pr_ineligible_email_update.title': "Mise à jour du courriel d'inadmissibilité pour les résidents permanents",
  'changelog.entry.2026_12_14_pr_ineligible_email_update.summary': "Actualisation du courriel d'inadmissibilité des résidents permanents (< 3 ans) dans la banque de courriels et dans les onglets de réorientation afin de préciser la capture d'écran et la durée totale requises du calculateur IRCC ainsi que la prise en compte du temps passé au Canada avant la résidence permanente (0,5 jour par jour jusqu'à 365 jours avec pièces justificatives), en français et en anglais.",

  'changelog.entry.2026_12_14_sip_update.title': 'Mise à jour du SIP du 14 décembre 2026',
  'changelog.entry.2026_12_14_sip_update.summary': "Actualisation des données du SIP en date du 14 décembre 2026 (sans modification des programmes PFOR), incluant la fermeture à l'admission des métiers 00115 (Non qualifié), 00135 (PFS-MR), 00138 (Non qualifié), 00155 (PFS-MR), 00394 (Semi-qualifié) et 00405 (PFS-MR), ainsi que l'ouverture au traitement du métier 00409 (PFS-MR).",

  'changelog.entry.2026_12_11_additional_docs_job_titles_en.title': 'Traduction en anglais des noms de métiers dans les documents additionnels',
  'changelog.entry.2026_12_11_additional_docs_job_titles_en.summary': "Correction de l'affichage dans la section « Documents supplémentaires selon les métiers » du volet Recruteur afin que le nom de chaque métier s'affiche en anglais lorsque l'application est en version anglaise, tout en conservant l'affichage en français dans la version française.",

  'changelog.entry.2026_12_11_extra_tests_direct_visibility.title': 'Affichage direct des tests supplémentaires dans le panneau Expérience',
  'changelog.entry.2026_12_11_extra_tests_direct_visibility.summary': "Les tests supplémentaires (ECE, ESOM, CEOPM et CSPN) s'affichent et s'évaluent désormais directement dans le panneau Expérience dès qu'un métier qui en requiert un est ajouté au dossier du postulant, sans dépendre de la case « Postulant déjà Intaker ».",

  'changelog.entry.2026_12_10_quebec_compliant_step2_wording.title': 'Précision du libellé temporaire au point 2 du courriel de dossier conforme (AOR Québec)',
  'changelog.entry.2026_12_10_quebec_compliant_step2_wording.summary': "Dans le texte temporaire du point 2 du courriel de dossier conforme pour l'AOR de Québec, retrait de la mention « Après avoir regardé la vidéo » et ajout de la précision « Vous serez bientôt contacté(e) », en français et en anglais.",

  'changelog.entry.2026_12_10_quebec_compliant_step2_offline.title': 'Adaptation temporaire du point 2 du courriel de dossier conforme (AOR Québec)',
  'changelog.entry.2026_12_10_quebec_compliant_step2_offline.summary': "En mode portail hors ligne dans l'AOR de Québec (volet Recruteur), remplacement de l'instruction de prise de rendez-vous sur le portail au point 2 du courriel de dossier conforme afin d'indiquer au postulant qu'il sera contacté par un recruteur pour effectuer sa séance d'information obligatoire, en français et en anglais.",

  'changelog.entry.2026_12_10_quebec_docs_regional_emails.title': "Ajout de la note temporaire des adresses courriel régionales pour les demandes de documents (AOR Québec)",
  'changelog.entry.2026_12_10_quebec_docs_regional_emails.summary': "En mode portail hors ligne dans l'AOR de Québec (volet Recruteur), ajout automatique d'une note temporaire indiquant les adresses courriel régionales (Québec, Montréal, Sherbrooke, Chicoutimi et Rimouski) dans tous les courriels demandant de fournir des documents ou des photos de documents, en français et en anglais.",

  'changelog.entry.2026_12_10_des_math_level_fix.title': "Correction de l'équivalence mathématique liée au DES (provinces avec 10e générale)",
  'changelog.entry.2026_12_10_des_math_level_fix.summary': "Correction d'un bogue où le cochage de « DES/12e années complété » accordait automatiquement le préalable de mathématiques appliquées de 10e année, rendant faussement admissibles certains métiers en C.-B./Yukon, Alberta/T.N.-O./Nunavut et Nouveau-Brunswick lorsque seul le cours de mathématiques de 10e générale était coché.",

  'changelog.entry.2026_12_10_des_lowest_math_by_province.title': 'Sélection automatique des mathématiques selon la province (DES / 12e année)',
  'changelog.entry.2026_12_10_des_lowest_math_by_province.summary': "Lorsqu'on coche « DES/12e années complété » dans le panneau de scolarité des onglets de réorientation, l'application coche désormais automatiquement le cours de mathématiques du niveau le plus bas correspondant à la province sélectionnée dans la liste déroulante au lieu de toujours cocher CST IV.",

  'changelog.entry.2026_12_10_compliant_email_refactor.title': 'Refactorisation des courriels de dossiers conformes',
  'changelog.entry.2026_12_10_compliant_email_refactor.summary': 'Découpage du générateur des courriels de dossiers conformes (régulier, CAF 101 PFOR et Lien PA PFOR) en modules dédiés et centralisation de leurs textes français et anglais dans un dictionnaire de traduction.',

  'changelog.entry.2026_12_10_hq_borden_pas_caf101_compliant_email.title': "Adaptation des courriels CAF 101 et dossier conforme pour l'option PAS (HQ/Borden)",
  'changelog.entry.2026_12_10_hq_borden_pas_caf101_compliant_email.summary': "Dans l'option PAS de l'AOR HQ/Borden (postulants réguliers et PFOR), retrait de la présentation Forces 101 du point 1 dans le courriel CAF 101 et le courriel de dossier conforme, ainsi que retrait complet du point 2 concernant la prise de rendez-vous et la consultation auprès d'un recruteur, en français et en anglais.",

  'changelog.entry.2026_12_08_reo_waiver_registry_note.title': "Ajout de la mention « Dispense possible » dans la note au registre",
  'changelog.entry.2026_12_08_reo_waiver_registry_note.summary': "Lorsqu'une dispense possible est cochée pour un métier au dossier en réorientation standard, la mention « Dispense possible » s'ajoute désormais dans la parenthèse du métier dans la note au registre.",

  'changelog.entry.2026_12_08_reo_possible_waiver.title': "Ajout de l'option « Dispense possible » par métier au dossier (Réorientation)",
  'changelog.entry.2026_12_08_reo_possible_waiver.summary': "Ajout de la case à cocher « Dispense possible » dans la pastille de chaque métier au dossier dans l'onglet de réorientation standard afin d'ignorer les exigences de scolarité pour ce métier et de le considérer comme admissible sur le plan académique.",

  'changelog.entry.2026_12_08_pfor_no_highly_competitive_note.title': 'Retrait de la mention « Très Contingenté* » en réorientation PFOR',
  'changelog.entry.2026_12_08_pfor_no_highly_competitive_note.summary': "Retrait du badge et de la note « Très Contingenté* » dans les courriels de réorientation PFOR (réorientation PFOR, gestion des attentes, dossier non encore évalué par les CMC et refus CMR), cette note ne s'appliquant pas au programme PFOR.",

  'changelog.entry.2026_12_08_pfor_medical_compatibility.title': 'Compatibilité complète de la logique médicale en réorientation PFOR',
  'changelog.entry.2026_12_08_pfor_medical_compatibility.summary': "Alignement complet du volet PFOR avec la logique médicale de réorientation : ajout des limitations d'emploi médicales (MEL), filtrage médical des métiers PFOR proposés, affichage des raisons médicales détaillées par choix au dossier, mise à jour de la note de registre et ouverture automatique des critères MR lorsqu'une limitation médicale empêche l'admissibilité PFOR.",

  'changelog.entry.2026_12_07_sip_update.title': 'Mise à jour du SIP du 7 décembre 2026',
  'changelog.entry.2026_12_07_sip_update.summary': "Actualisation des données du SIP en date du 7 décembre 2026 (sans modification des programmes PFOR), incluant l'ouverture du métier 00197 en EDO à l'admission, la fermeture à l'admission du métier 00299 (Non qualifié) et l'ajout du programme PFS-MR pour le métier 00409.",

  'changelog.entry.2026_12_04_update_banner_visibility_position.title': 'Bannière de mise à jour plus visible et replacée vers le haut',
  'changelog.entry.2026_12_04_update_banner_visibility_position.summary': "Amélioration de l'apparence de la bannière de nouvelle version disponible (couleurs contrastées et bouton d'actualisation mis en évidence) et déplacement de son affichage vers le haut de l'écran, sous la barre supérieure.",

  'changelog.entry.2026_12_04_admin_update_banner_always_visible.title': 'Affichage permanent du bandeau de mise à jour en mode administrateur',
  'changelog.entry.2026_12_04_admin_update_banner_always_visible.summary': "Le bandeau de notification de mise à jour s'affiche désormais systématiquement dès que la version administrateur est ouverte ou déverrouillée.",

  'changelog.entry.2026_12_03_00195_edo_standards.title': "Mise à jour des normes d'entrée EDO pour le métier 00195 (Soins infirmiers)",
  'changelog.entry.2026_12_03_00195_edo_standards.summary': "Mise à jour des exigences de scolarité (Baccalauréat en sciences infirmières ou en sciences des soins infirmiers) et d'expérience (permis d'exercice en règle à l'état actif et curriculum vitae) pour le métier 00195 en EDO, avec alignement de la logique de réorientation et des documents supplémentaires en français et en anglais.",

  'changelog.entry.2026_12_03_auto_update_banner.title': "Notification automatique lors d'une nouvelle mise à jour en ligne",
  'changelog.entry.2026_12_03_auto_update_banner.summary': "Ajout d'une vérification automatique de version après chaque déploiement afin d'afficher un bandeau bilingue proposant d'actualiser la page lorsqu'une nouvelle version est disponible.",

  'changelog.entry.2026_12_03_id_invalide_autre_instr.title': "Mise à jour des instructions pour « Autre document (non accepté) » (Pièce d'identité)",
  'changelog.entry.2026_12_03_id_invalide_autre_instr.summary': "Précision des instructions bilingues sous « Document n'est pas une pièce d'identité valide » afin de mentionner les pièces acceptées (permis de conduire provincial, carte d'assurance maladie hors Ontario, passeport canadien).",

  'changelog.entry.2026_12_03_calendar_date_translation.title': 'Traduction automatique des dates sélectionnées au calendrier dans les courriels',
  'changelog.entry.2026_12_03_calendar_date_translation.summary': "Correction de la traduction des mois pour que toute date choisie via un calendrier ou une série de cours s'affiche en français dans la section française et en anglais dans la section anglaise des courriels (offres d'enrôlement, avis de fermeture, rappel de cérémonie) ainsi que dans les aperçus et notes.",

  'changelog.entry.2026_12_03_changelog_ui.title': 'Ajout du journal des mises à jour visible aux utilisateurs',
  'changelog.entry.2026_12_03_changelog_ui.summary': "Création d'une page dédiée permettant de consulter, filtrer et rechercher l'historique des ajouts, modifications, corrections et retraits de l'application en français et en anglais.",

  'changelog.entry.2026_12_03_cit_autres.title': 'Motif de rejet « Autres documents » pour la preuve de citoyenneté',
  'changelog.entry.2026_12_03_cit_autres.summary': 'Ajout du motif de rejet « Autres documents » sous « Document ne prouvant pas le statut de citoyenneté » dans la tâche de certificat de naissance / preuve de citoyenneté, avec instructions et notes de registre bilingues.',

  'changelog.entry.2026_12_03_photocopie_nb.title': 'Uniformisation des motifs « Photocopie en noir et blanc » et ajout au certificat de citoyenneté',
  'changelog.entry.2026_12_03_photocopie_nb.summary': 'Ajout du motif de rejet au certificat de citoyenneté et renommage de tous les motifs « Photocopie » en « Photocopie en noir et blanc » avec mise à jour des instructions en français et en anglais.',

  'changelog.entry.2026_12_03_montreal_gd.title': 'Parcours Local et OTA adapté pour le détachement de Montréal (AOR Québec)',
  'changelog.entry.2026_12_03_montreal_gd.summary': 'Pour le détachement de Montréal, le choix Local dirige vers la configuration locale de Montréal avec les cases et courriels médicaux locaux dans Premier contact et Évaluation médicale, tandis que le choix OTA cible uniquement Toronto.',

  'changelog.entry.2026_12_03_qc_detachments.title': "Sélection du détachement dans l'AOR Québec",
  'changelog.entry.2026_12_03_qc_detachments.summary': "Ajout d'une page de sélection de détachement (Québec, Montréal, Sherbrooke, Chicoutimi et Rimouski) dans le volet Gestionnaire de dossier de l'AOR Québec, avec sauvegarde locale et bouton pour changer de détachement.",

  'changelog.entry.2026_12_03_tsd_pi_selfie.title': "Correction de la note de registre TSD-PI et ajout d'un motif pour l'égoportrait",
  'changelog.entry.2026_12_03_tsd_pi_selfie.summary': "Mise à jour de la note de registre anglaise pour afficher « TSD-PI » au lieu de « IP-TAD » et ajout du motif de rejet « Pièce d'identité expirée » dans la tâche Égoportrait.",
};

export const CHANGELOG_EN: TranslationDictionary = {
  // Navigation & Page Chrome
  'changelog.buttonLabel': 'Update Log',
  'changelog.buttonTitle': 'View the application update log',
  'changelog.title': 'Update Log',
  'changelog.subtitle': 'History of additions, changes, fixes, and removals made to MARCEL.',
  'changelog.backBtn': 'Return to role selection',
  'changelog.footer': 'MARCEL 2.0 — Application Update History',

  // Filters & Search
  'changelog.searchPlaceholder': 'Search updates (keyword, section, date)...',
  'changelog.clearSearch': 'Clear search',
  'changelog.filterAll': 'All',
  'changelog.filterAdded': 'Added',
  'changelog.filterChanged': 'Changed',
  'changelog.filterFixed': 'Fixed',
  'changelog.filterRemoved': 'Removed',

  // Categories
  'changelog.category.added': 'Added',
  'changelog.category.changed': 'Changed',
  'changelog.category.fixed': 'Fixed',
  'changelog.category.removed': 'Removed',

  // Scopes
  'changelog.scope.general': 'General',
  'changelog.scope.recruiter': 'Recruiter',
  'changelog.scope.gd': 'File Manager',

  // Counters & Empty State
  'changelog.countSingle': '{count} entry',
  'changelog.countPlural': '{count} entries',
  'changelog.emptyTitle': 'No updates found',
  'changelog.emptyDesc': 'No entries match your selected filters. Try a different search term or reset the filters.',
  'changelog.resetFilters': 'Reset filters',

  // Changelog Entries (newest first)
  'changelog.entry.2026_12_16_preview_panels_refactor.title': 'Refactored Email & Note preview panels into dedicated sub-components',
  'changelog.entry.2026_12_16_preview_panels_refactor.summary': 'Split the Email & Note preview panels (Recruiter and File Manager streams) and the “Paper Applicant” header controls into standalone sub-components to streamline the architecture and improve maintainability, with zero change to existing behavior.',

  'changelog.entry.2026_12_16_postulant_papier_matricule_field.title': 'Added Service Number field for the “Paper Applicant” email',
  'changelog.entry.2026_12_16_postulant_papier_matricule_field.summary': 'Added a “Service No.” field in the header of the Email & Note panel (Recruiter and File Manager streams, Quebec AOR) to automatically populate the service number directly inside item 2 of the “Paper Applicant” email, and removed the service number header from the top of the email, in both French and English.',

  'changelog.entry.2026_12_15_pfor_attentes_truthful_note.title': 'Fixed ROTP expectations management registry note accuracy',
  'changelog.entry.2026_12_15_pfor_attentes_truthful_note.summary': 'When at least one occupation on file is in expectations management (ROTP), the registry note now accurately reflects the actual status of each occupation on file just like the email (available positions filled or processing closed for expectations management trades, along with actual ineligibility reasons such as RMC admission stream, age, citizenship, medical limitations, or additional selection tests for each trade), in both French and English.',

  'changelog.entry.2026_12_15_postulant_papier_email.title': 'Added “Paper Applicant” email (SEAF / Drug Questionnaire) for the Quebec AOR',
  'changelog.entry.2026_12_15_postulant_papier_email.summary': 'During the temporary portal outage for the Quebec AOR, added a new “Paper Applicant (SEAF / Drug Questionnaire)” template to the email bank in both the Recruiter and File Manager streams, featuring a header checkbox to conditionally include the Drug Use Questionnaire (QDrogue) and automatically update the registry note, in both French and English.',

  'changelog.entry.2026_12_15_pfor_compliant_note_task_4_5.title': 'Added “task 4.5 assigned” to the compliant ROTP note',
  'changelog.entry.2026_12_15_pfor_compliant_note_task_4_5.summary': 'For a fully compliant ROTP file, added the mention “task 4.5 assigned” right before the MCC Tag in the generated registry note, in both French and English.',

  'changelog.entry.2026_12_14_quebec_offline_merged_regional_email.title': 'Merged next steps paragraph with regional emails (Quebec AOR)',
  'changelog.entry.2026_12_14_quebec_offline_merged_regional_email.summary': 'While the applicant portal is offline in the Quebec AOR (Recruiter stream), temporarily merged the next steps and conclusion paragraphs in reorientation and ROTP emails with the list of regional email addresses, instructing applicants to write to their regional email address instead of replying directly to the email, in both French and English.',

  'changelog.entry.2026_12_14_remove_portal_link_sentences.title': 'Temporary removal of portal link sentences across all emails',
  'changelog.entry.2026_12_14_remove_portal_link_sentences.summary': 'While the applicant portal is offline, temporarily removed sentences directing applicants to visit or log in to their portal along with the login link across all emails (task rejections, reorientation, compliant files, reminders, first contact, and medical evaluation), in both French and English.',

  'changelog.entry.2026_12_14_pfor_experience_panel_visibility_fix.title': 'Fixed Experience panel visibility in ROTP reorientation',
  'changelog.entry.2026_12_14_pfor_experience_panel_visibility_fix.summary': 'Fixed a layout issue that prevented the Experience panel and additional selection test cards (ECE, ESOM, CEOPM, and CSPN) from appearing in the ROTP reorientation tab and ROTP applicant mode when matching occupations are selected on file.',

  'changelog.entry.2026_12_14_pfor_extra_tests_experience_panel.title': 'Display of the Experience panel and additional selection tests in ROTP reorientation',
  'changelog.entry.2026_12_14_pfor_extra_tests_experience_panel.summary': 'In the ROTP reorientation tab, added automatic display of the Experience panel with the matching additional selection test cards (ECE, ESOM, CEOPM, and CSPN) whenever a corresponding occupation is selected in the current file choices, fully integrated into eligibility checks, notes, and emails.',

  'changelog.entry.2026_12_14_citizenship_missing_from_file_reasons.title': 'Added “Missing from file” reason for citizenship and permanent residence documents',
  'changelog.entry.2026_12_14_citizenship_missing_from_file_reasons.summary': 'Added the “Missing from file” rejection reason for the Birth Certificate, Citizenship Certificate, and Permanent Resident Card documents, including applicant instructions and registry notes in both French and English.',

  'changelog.entry.2026_12_14_pr_ineligible_email_update.title': 'Updated Permanent Resident ineligibility email',
  'changelog.entry.2026_12_14_pr_ineligible_email_update.summary': 'Updated the Permanent Resident (< 3 years) ineligibility email in both the email bank and reorientation tabs to specify the required IRCC calculator screenshot and total duration, as well as how pre-permanent-residence time in Canada is counted (0.5 days per day up to 365 days with supporting documents), in both French and English.',

  'changelog.entry.2026_12_14_sip_update.title': 'SIP update for December 14, 2026',
  'changelog.entry.2026_12_14_sip_update.summary': 'Updated SIP data as of December 14, 2026 (excluding PFOR programs), including closing admission for occupations 00115 (Unskilled), 00135 (NCM-STEP), 00138 (Unskilled), 00155 (NCM-STEP), 00394 (Semi-skilled), and 00405 (NCM-STEP), as well as opening processing for occupation 00409 (NCM-STEP).',

  'changelog.entry.2026_12_11_additional_docs_job_titles_en.title': 'English translation of occupation names in additional documents',
  'changelog.entry.2026_12_11_additional_docs_job_titles_en.summary': 'Fixed the “Additional documents based on occupations” section in the Recruiter stream so that each occupation name displays in English when the application is set to English, while preserving the French display in the French version.',

  'changelog.entry.2026_12_11_extra_tests_direct_visibility.title': 'Direct display of additional selection tests in the Experience panel',
  'changelog.entry.2026_12_11_extra_tests_direct_visibility.summary': "Additional selection tests (ECE, ESOM, CEOPM, and CSPN) now display and evaluate directly in the Experience panel as soon as an occupation requiring one is added to the applicant's file, without requiring the “Applicant Already Intaked” checkbox.",

  'changelog.entry.2026_12_10_quebec_compliant_step2_wording.title': 'Refined temporary wording for item 2 of the compliant file email (Quebec AOR)',
  'changelog.entry.2026_12_10_quebec_compliant_step2_wording.summary': 'In the temporary item 2 wording of the compliant file email for the Quebec AOR, removed “After viewing the video” and updated the phrasing to “You will soon be contacted”, in both French and English.',

  'changelog.entry.2026_12_10_quebec_compliant_step2_offline.title': 'Temporary update to item 2 of the compliant file email (Quebec AOR)',
  'changelog.entry.2026_12_10_quebec_compliant_step2_offline.summary': 'While the applicant portal is offline in the Quebec AOR (Recruiter stream), replaced the portal appointment-booking instruction in item 2 of the compliant file email to inform the applicant that they will be contacted by a recruiter to complete their mandatory information session, in both French and English.',

  'changelog.entry.2026_12_10_quebec_docs_regional_emails.title': 'Added temporary regional email addresses notice for document requests (Quebec AOR)',
  'changelog.entry.2026_12_10_quebec_docs_regional_emails.summary': 'While the applicant portal is offline in the Quebec AOR (Recruiter stream), automatically adds a temporary notice listing the regional email addresses (Quebec, Montreal, Sherbrooke, Chicoutimi, and Rimouski) to every email requesting documents or photos of documents, in both French and English.',

  'changelog.entry.2026_12_10_des_math_level_fix.title': 'Fixed High School Diploma math equivalence (provinces starting at Grade 10 General)',
  'changelog.entry.2026_12_10_des_math_level_fix.summary': 'Fixed a bug where checking “High School Diploma / Grade 12 completed” automatically granted the Grade 10 Applied Math prerequisite, causing occupations requiring Applied Math to appear erroneously as eligible in BC/Yukon, Alberta/NWT/Nunavut, and New Brunswick when only Grade 10 General Math was checked.',

  'changelog.entry.2026_12_10_des_lowest_math_by_province.title': 'Automatic math selection by province (High School Diploma / Grade 12)',
  'changelog.entry.2026_12_10_des_lowest_math_by_province.summary': 'When checking “High School Diploma / Grade 12 completed” in the education panel of the reorientation tabs, the application now automatically checks the lowest-level mathematics course for the province currently selected in the dropdown instead of always checking CST IV.',

  'changelog.entry.2026_12_10_compliant_email_refactor.title': 'Refactored compliant file email generators',
  'changelog.entry.2026_12_10_compliant_email_refactor.summary': 'Split the compliant file email generator (standard, ROTP CAF 101, and ROTP PA Link) into dedicated modules and centralized their French and English text in a translation dictionary.',

  'changelog.entry.2026_12_10_hq_borden_pas_caf101_compliant_email.title': 'Updated CAF 101 and compliant file emails for PAS option (HQ/Borden)',
  'changelog.entry.2026_12_10_hq_borden_pas_caf101_compliant_email.summary': 'For the HQ/Borden AOR PAS option (regular and ROTP applicants), removed the Forces 101 presentation from item 1 in the CAF 101 email and compliant file email, as well as the entire item 2 regarding scheduling a consultation appointment with a recruiter, in both French and English.',

  'changelog.entry.2026_12_08_reo_waiver_registry_note.title': 'Added “Possible waiver” notice to the registry note',
  'changelog.entry.2026_12_08_reo_waiver_registry_note.summary': 'When “Possible waiver” is checked for an occupation on file in standard reorientation, “Possible waiver” is now automatically included inside that occupation’s parentheses in the registry note.',

  'changelog.entry.2026_12_08_reo_possible_waiver.title': 'Added “Possible waiver” option per file occupation (Reorientation)',
  'changelog.entry.2026_12_08_reo_possible_waiver.summary': 'Added a “Possible waiver” checkbox inside the card for each occupation on file in the standard Reorientation tab to ignore education requirements for that occupation and treat it as academically eligible.',

  'changelog.entry.2026_12_08_pfor_no_highly_competitive_note.title': 'Removed “Highly Competitive*” notice from ROTP reorientation',
  'changelog.entry.2026_12_08_pfor_no_highly_competitive_note.summary': 'Removed the “Highly Competitive*” badge and footnote from ROTP reorientation emails (ROTP reorientation, expectations management, file not yet evaluated by CMC, and RMC refusal), as this notice does not apply to ROTP.',

  'changelog.entry.2026_12_08_pfor_medical_compatibility.title': 'Full medical reorientation compatibility in ROTP',
  'changelog.entry.2026_12_08_pfor_medical_compatibility.summary': 'Fully aligned the ROTP stream with the medical reorientation logic: added Medical Employment Limitations (MEL) checkboxes, medical filtering of suggested ROTP occupations, detailed per-choice medical diagnostics, updated registry notes, and automatic NCM education/experience panel support when medical limitations block ROTP eligibility.',

  'changelog.entry.2026_12_07_sip_update.title': 'SIP update for December 7, 2026',
  'changelog.entry.2026_12_07_sip_update.summary': 'Updated SIP data as of December 7, 2026 (excluding PFOR programs), including opening admission for occupation 00197 (DEO), closing admission for occupation 00299 (Unskilled), and adding NCM-STEP (PFS-MR) status for occupation 00409.',

  'changelog.entry.2026_12_04_update_banner_visibility_position.title': 'More visible update banner repositioned toward the top',
  'changelog.entry.2026_12_04_update_banner_visibility_position.summary': 'Enhanced the visual prominence of the new version banner with higher-contrast colors and a highlighted refresh button, and moved its position closer to the top of the screen below the header bar.',

  'changelog.entry.2026_12_04_admin_update_banner_always_visible.title': 'Update banner always visible in administrator mode',
  'changelog.entry.2026_12_04_admin_update_banner_always_visible.summary': 'The update notification banner now displays automatically whenever the administrator mode is opened or unlocked.',

  'changelog.entry.2026_12_03_00195_edo_standards.title': 'Updated DEO entry standards for occupation 00195 (Nursing Officer)',
  'changelog.entry.2026_12_03_00195_edo_standards.summary': "Updated the education (Bachelor's degree in Nursing or Nursing Science) and experience requirements (active practice licence in good standing and Curriculum Vitae) for occupation 00195 under DEO, with aligned bilingual reorientation logic and additional documents.",

  'changelog.entry.2026_12_03_auto_update_banner.title': 'Automatic notification when a new update is published',
  'changelog.entry.2026_12_03_auto_update_banner.summary': 'Added automatic version checking after each deployment to display a bilingual banner prompting users to refresh the page whenever a newer version is available.',

  'changelog.entry.2026_12_03_id_invalide_autre_instr.title': 'Updated instructions for “Other document (not accepted)” (Photo ID)',
  'changelog.entry.2026_12_03_id_invalide_autre_instr.summary': 'Updated the bilingual instructions under “Document is not a valid ID” to specify accepted Canadian government-issued photo IDs (provincial driver’s licence, health insurance card excluding Ontario, Canadian passport).',

  'changelog.entry.2026_12_03_calendar_date_translation.title': 'Automatic translation of calendar dates inside bilingual emails',
  'changelog.entry.2026_12_03_calendar_date_translation.summary': 'Fixed month translation so that any date picked from a calendar or course series displays in French in the French section and in English in the English section across emails (enrolment offers, closing notices, ceremony reminders), as well as in previews and registry notes.',

  'changelog.entry.2026_12_03_changelog_ui.title': 'Added user-visible Update Log',
  'changelog.entry.2026_12_03_changelog_ui.summary': 'Created a dedicated page allowing users to view, filter, and search the history of additions, changes, fixes, and removals in both French and English.',

  'changelog.entry.2026_12_03_cit_autres.title': '“Other documents” rejection reason for proof of citizenship',
  'changelog.entry.2026_12_03_cit_autres.summary': 'Added the “Other documents” rejection reason under “Document not proving citizenship status” in the birth certificate / citizenship proof task, with bilingual applicant instructions and registry notes.',

  'changelog.entry.2026_12_03_photocopie_nb.title': 'Standardized “Black and white photocopy” reasons and added to citizenship certificate',
  'changelog.entry.2026_12_03_photocopie_nb.summary': 'Added the photocopy rejection reason for the citizenship certificate and renamed all “Photocopy” reasons to “Black and white photocopy” with updated French and English instructions.',

  'changelog.entry.2026_12_03_montreal_gd.title': 'Adapted Local and OTA workflow for Montreal detachment (Quebec AOR)',
  'changelog.entry.2026_12_03_montreal_gd.summary': 'For the Montreal detachment, Local routes directly to Montreal local options with matching local medical checkboxes and emails in First Contact and Medical Evaluation, while OTA targets Toronto only.',

  'changelog.entry.2026_12_03_qc_detachments.title': 'Detachment selection in Quebec AOR',
  'changelog.entry.2026_12_03_qc_detachments.summary': 'Added a detachment selection page (Quebec, Montreal, Sherbrooke, Chicoutimi, and Rimouski) in the Quebec AOR File Manager workflow, with automatic local storage persistence and a button to switch detachments.',

  'changelog.entry.2026_12_03_tsd_pi_selfie.title': 'Updated TSD-PI registry note and added expired ID reason for Selfie',
  'changelog.entry.2026_12_03_tsd_pi_selfie.summary': 'Updated the English registry note to display “TSD-PI” instead of “IP-TAD” and added the “Expired ID” rejection reason under the Selfie task.',
};
