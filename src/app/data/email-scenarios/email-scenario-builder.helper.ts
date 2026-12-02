import { getForcesHelpCentreUrl } from '../app-links.data';
import { EmailScenario } from './email-scenario.models';

export interface BilingualScenarioBodies {
  id: string;
  subjectFr?: string;
  subjectEn?: string;
  frHtml: string;
  enHtml: string;
  frText: string;
  enText: string;
}

const DEFAULT_SUBJECT_FR = "Forces armées canadiennes/Canadian Armed Forces";
const DEFAULT_SUBJECT_EN = "Canadian Armed Forces / Forces armées canadiennes";

export function buildBilingualScenario(params: BilingualScenarioBodies): EmailScenario {
  const helpFrUrl = getForcesHelpCentreUrl(false);
  const helpEnUrl = getForcesHelpCentreUrl(true);

  const bodyHtml = `
      <div style="font-family: Calibri, sans-serif; font-size: 11pt; color: #000;">
        <p><span style="background-color: yellow;">English message will follow.</span></p>
        <p>Bonjour,</p>
        ${params.frHtml.trim()}
        <p>Cordialement,</p>
        <p>L’équipe de recrutement des Forces armées canadiennes<br>
        Centre de recrutement des Forces canadiennes Québec<br>
        Commandement du Personnel militaire / Forces armées canadiennes<br>
        <a href="${helpFrUrl}" target="_blank" class="text-blue-600 hover:underline" style="color: #2563eb; text-decoration: underline;">Centre d’assistance | Forces armées canadiennes</a></p>
        
        <br><p>______________________________________________________________________________</p><br>

        <p>Hello,</p>
        ${params.enHtml.trim()}
        <p>Sincerely,</p>
        <p>The Canadian Armed Forces Recruiting Team<br>
        Canadian Forces Recruiting Centre Quebec<br>
        Military Personnel Command / Canadian Armed Forces<br>
        <a href="${helpEnUrl}" target="_blank" class="text-blue-600 hover:underline" style="color: #2563eb; text-decoration: underline;">Help Centre | Canadian Armed Forces</a></p>
      </div>
    `;

  const bodyText = `English message will follow.

Bonjour,

${params.frText.trim()}

Cordialement,

L’équipe de recrutement des Forces armées canadiennes
Centre de recrutement des Forces canadiennes Québec
Commandement du Personnel militaire / Forces armées canadiennes
Centre d’assistance | Forces armées canadiennes

______________________________________________________________________________

Hello,

${params.enText.trim()}

Sincerely,

The Canadian Armed Forces Recruiting Team
Canadian Forces Recruiting Centre Quebec
Military Personnel Command / Canadian Armed Forces
Help Centre | Canadian Armed Forces`;

  return {
    id: params.id,
    subjectFr: params.subjectFr ?? DEFAULT_SUBJECT_FR,
    subjectEn: params.subjectEn ?? DEFAULT_SUBJECT_EN,
    bodyHtml,
    bodyText,
  };
}
