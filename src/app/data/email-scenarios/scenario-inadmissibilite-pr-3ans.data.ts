import { EMAILS_REORIENTATION_EN, EMAILS_REORIENTATION_FR } from '../../i18n/dictionaries/emails-reorientation.dict';
import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_INADMISSIBILITE_PR_3ANS: EmailScenario = buildBilingualScenario({
  id: "inadmissibilite_pr_3ans",
  frHtml: `
        <p>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro1']}</p>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro2']}</p>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro3']}</p>
        <ul style="padding-left: 20px; margin-top: 8px; margin-bottom: 16px;">
          <li><strong>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt1Bold']}</strong></li>
          <li><strong>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt2Bold']}</strong> ${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt2Rest']}</li>
        </ul>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.closing1']}</p>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.closing2']}</p>
  `,
  enHtml: `
        <p>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro1']}</p>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro2']}</p>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro3']}</p>
        <ul style="padding-left: 20px; margin-top: 8px; margin-bottom: 16px;">
          <li><strong>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt1Bold']}</strong></li>
          <li><strong>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt2Bold']}</strong> ${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt2Rest']}</li>
        </ul>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.closing1']}</p>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.closing2']}</p>
  `,
  frText: `
${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro1']}

${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro2']}

${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.intro3']}
  - ${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt1Bold']}
  - ${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt2Bold']} ${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.opt2Rest']}

${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.closing1']}

${EMAILS_REORIENTATION_FR['reoEmail.prUnder3.closing2']}
  `,
  enText: `
${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro1']}

${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro2']}

${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.intro3']}
  - ${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt1Bold']}
  - ${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt2Bold']} ${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.opt2Rest']}

${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.closing1']}

${EMAILS_REORIENTATION_EN['reoEmail.prUnder3.closing2']}
  `,
});
