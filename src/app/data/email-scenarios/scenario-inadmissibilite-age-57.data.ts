import { EMAILS_REORIENTATION_EN, EMAILS_REORIENTATION_FR } from '../../i18n/dictionaries/emails-reorientation.dict';
import { EmailScenario } from './email-scenario.models';
import { buildBilingualScenario } from './email-scenario-builder.helper';

export const SCENARIO_INADMISSIBILITE_AGE_57: EmailScenario = buildBilingualScenario({
  id: "inadmissibilite_age_57",
  frHtml: `
        <p>${EMAILS_REORIENTATION_FR['reoEmail.age57.body1']}</p>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.age57.body2']}</p>
        <p>${EMAILS_REORIENTATION_FR['reoEmail.age57.thanks']}</p>
  `,
  enHtml: `
        <p>${EMAILS_REORIENTATION_EN['reoEmail.age57.body1']}</p>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.age57.body2']}</p>
        <p>${EMAILS_REORIENTATION_EN['reoEmail.age57.thanks']}</p>
  `,
  frText: `
${EMAILS_REORIENTATION_FR['reoEmail.age57.body1']}

${EMAILS_REORIENTATION_FR['reoEmail.age57.body2']}

${EMAILS_REORIENTATION_FR['reoEmail.age57.thanks']}
  `,
  enText: `
${EMAILS_REORIENTATION_EN['reoEmail.age57.body1']}

${EMAILS_REORIENTATION_EN['reoEmail.age57.body2']}

${EMAILS_REORIENTATION_EN['reoEmail.age57.thanks']}
  `,
});
