import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_VERIFICATION_EDO_VS_PFOR: EmailScenario = buildBilingualScenario({
  id: "verification_edo_vs_pfor",
  frHtml: `
        <p>Selon les renseignements actuellement consignés à votre dossier, vous avez indiqué souhaiter vous enrôler dans les Forces armées canadiennes (FAC) à titre d’officier par l’entremise du programme Entrée directe comme officier (EDO).</p>
        <p>Veuillez noter que ce programme d’enrôlement exige la détention d’un baccalauréat. Or, à partir des informations et des documents présentement disponibles à votre dossier, nous ne sommes pas en mesure de confirmer que cette exigence est satisfaite. Il est possible que le diplôme requis n’ait pas encore été téléversé ou que certaines informations demeurent manquantes.</p>
        <p>Nous souhaitons donc valider avec vous que le programme d’enrôlement sélectionné correspond bien à votre intention. Si vous ne détenez pas actuellement un baccalauréat, il est possible que vous souhaitiez plutôt présenter votre candidature dans le cadre du Programme de formation des officiers de la régulière (PFOR). Ce programme permet aux candidats admissibles d'effectuer des études universitaires subventionnées en vue de l'obtention d'un baccalauréat tout en poursuivant un cheminement vers une carrière d'officier au sein des FAC.</p>
        <p>Nous vous demandons de répondre à ce courriel dans les meilleurs délais afin de confirmer le programme d’enrôlement souhaité. Le cas échéant, nous pourrons apporter les modifications nécessaires à votre dossier et poursuivre le traitement de votre demande en conséquence.</p>
  `,
  enHtml: `
        <p>According to the information currently recorded in your file, you have indicated your intention to enroll in the Canadian Armed Forces (CAF) as an officer through the Direct Entry Officer (DEO) entry plan.</p>
        <p>Please note that this entry plan requires applicants to hold a bachelor's degree. Based on the information and documents currently available in your file, we are unable to confirm that this requirement has been met. It is possible that the required degree has not yet been uploaded to your file or that certain information is still missing.</p>
        <p>We would therefore like to confirm that the entry plan selected reflects your intended application pathway. If you do not currently hold a bachelor's degree, you may instead wish to apply through the Regular Officer Training Plan (ROTP). This program allows eligible applicants to pursue subsidized university studies leading to the completion of a bachelor's degree while working toward a career as an officer in the CAF.</p>
        <p>We ask that you reply to this email at your earliest convenience to confirm the entry plan you wish to pursue. If necessary, we will make the appropriate changes to your file and continue processing your application accordingly.</p>
  `,
  frText: `
Selon les renseignements actuellement consignés à votre dossier, vous avez indiqué souhaiter vous enrôler dans les Forces armées canadiennes (FAC) à titre d’officier par l’entremise du programme Entrée directe comme officier (EDO).

Veuillez noter que ce programme d’enrôlement exige la détention d’un baccalauréat. Or, à partir des informations et des documents présentement disponibles à votre dossier, nous ne sommes pas en mesure de confirmer que cette exigence est satisfaite. Il est possible que le diplôme requis n’ait pas encore été téléversé ou que certaines informations demeurent manquantes.

Nous souhaitons donc valider avec vous que le programme d’enrôlement sélectionné correspond bien à votre intention. Si vous ne détenez pas actuellement un baccalauréat, il est possible que vous souhaitiez plutôt présenter votre candidature dans le cadre du Programme de formation des officiers de la régulière (PFOR). Ce programme permet aux candidats admissibles d'effectuer des études universitaires subventionnées en vue de l'obtention d'un baccalauréat tout en poursuivant un cheminement vers une carrière d'officier au sein des FAC.

Nous vous demandons de répondre à ce courriel dans les meilleurs délais afin de confirmer le programme d’enrôlement souhaité. Le cas échéant, nous pourrons apporter les modifications nécessaires à votre dossier et poursuivre le traitement de votre demande en conséquence.
  `,
  enText: `
According to the information currently recorded in your file, you have indicated your intention to enroll in the Canadian Armed Forces (CAF) as an officer through the Direct Entry Officer (DEO) entry plan.

Please note that this entry plan requires applicants to hold a bachelor's degree. Based on the information and documents currently available in your file, we are unable to confirm that this requirement has been met. It is possible that the required degree has not yet been uploaded to your file or that certain information is still missing.

We would therefore like to confirm that the entry plan selected reflects your intended application pathway. If you do not currently hold a bachelor's degree, you may instead wish to apply through the Regular Officer Training Plan (ROTP). This program allows eligible applicants to pursue subsidized university studies leading to the completion of a bachelor's degree while working toward a career as an officer in the CAF.

We ask that you reply to this email at your earliest convenience to confirm the entry plan you wish to pursue. If necessary, we will make the appropriate changes to your file and continue processing your application accordingly.
  `,
});
