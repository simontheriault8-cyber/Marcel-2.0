import { getPortalInactiveNotice } from "../../components/shared/email-blocks.helper";
import {
  PORTAL_CANDIDATE_URL,
  getForces101VideoUrl,
  getForcesCareersUrl,
  getBasicTrainingUrl,
} from "../../data/app-links.data";
import { PORTAL_OFFLINE_MODE } from "../../data/portal-status.config";
import { AppLang } from "../../i18n";
import {
  doesCompliantTasksRequestDocs,
  isPasHqBorden,
  tCompliant,
  wrapBilingualCompliantEmail,
} from "./compliant-email-shared.helper";
import {
  getQuebecDocsEmailNotice,
  isQuebecRecruiterOfflineMode,
} from "../../helpers/portal-offline-email.helper";

function buildStandardEmailBlockHtml(
  ctx: any,
  lang: AppLang,
  dossierJobs: any[],
  nonMandatoryTasksHtml: string,
  hideForces101AndPoint2: boolean,
): string {
  const isFr = lang === "fr";
  const linkStyle = 'style="color: #4f46e5; text-decoration: underline; font-weight: 500;"';

  let html = getPortalInactiveNotice(lang, true, ctx.i18n) + `<p>${tCompliant(ctx, "compliantEmail.std.greeting", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.std.thanks", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.std.requiredPrefix", lang)}<span style="background-color: #00FF00; font-weight: bold; padding: 0 4px;">${tCompliant(ctx, "compliantEmail.std.requiredHighlight", lang)}</span>${tCompliant(ctx, "compliantEmail.std.requiredSuffix", lang)}</p>`;

  html += `<p><strong>${tCompliant(ctx, "compliantEmail.std.step1Title", lang)}</strong></p>`;
  html += `<ul style="margin-top: 0; margin-bottom: 15px; list-style-type: disc; padding-left: 20px;">`;
  if (!hideForces101AndPoint2) {
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1Forces101Prefix", lang)}<a href="${getForces101VideoUrl(!isFr)}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step1Forces101Link", lang)}</a></li>`;
  }
  if (dossierJobs.length > 0) {
    const jobLinks = dossierJobs.map((j: any) => ctx.getPforJobLinkMarkup(j.id, isFr, true)).join(", ");
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1JobWithLinksPrefix", lang)}${jobLinks}</li>`;
  } else {
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1JobNoLinksPrefix", lang)}<a href="${getForcesCareersUrl(!isFr)}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step1CareersLink", lang)}</a></li>`;
  }
  html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingPrefix", lang)}<a href="${getBasicTrainingUrl(!isFr)}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingLink", lang)}</a>${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingSuffix", lang)}</li>`;
  html += `</ul>`;

  if (!hideForces101AndPoint2) {
    // @temporary-portal-offline
    if (isQuebecRecruiterOfflineMode(ctx)) {
      html += `<p><strong>${tCompliant(ctx, "compliantEmail.std.step2OfflineQuebec", lang)}</strong></p>`;
    } else {
      const step2Heading = isFr
        ? `<strong>${tCompliant(ctx, "compliantEmail.std.step2Bold", lang)}</strong>`
        : `<strong>${tCompliant(ctx, "compliantEmail.std.step2BoldBefore", lang)}<span style="font-weight: bold;">${tCompliant(ctx, "compliantEmail.std.step2BoldHighlight", lang)}</span>${tCompliant(ctx, "compliantEmail.std.step2BoldAfter", lang)}</strong>`;

      // @temporary-portal-offline
      const portalLinkHtml = PORTAL_OFFLINE_MODE
        ? " "
        : ` <a href="${PORTAL_CANDIDATE_URL}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step2PortalLink", lang)}</a>&nbsp;`;

      html += `<p>${step2Heading}${portalLinkHtml}<span style="background-color: #00FF00; padding: 0 4px; font-weight: 500;">${tCompliant(ctx, "compliantEmail.std.step2Highlight", lang)}</span></p>`;
    }
    html += `<p>${tCompliant(ctx, "compliantEmail.std.step2ConsultationDesc", lang)}</p>`;
  }

  if (nonMandatoryTasksHtml) {
    html += nonMandatoryTasksHtml;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx) && doesCompliantTasksRequestDocs(ctx)) {
    html += getQuebecDocsEmailNotice(lang, true, ctx.i18n);
  }

  html += `<p>${tCompliant(ctx, "compliantEmail.std.closing30Days", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.std.closingThanks", lang)}</p>`;
  html += `<p>${isFr ? ctx.getHtmlSignatureFr() : ctx.getHtmlSignatureEn()}</p>`;

  return html;
}

function buildStandardEmailBlockPlain(
  ctx: any,
  lang: AppLang,
  dossierJobs: any[],
  nonMandatoryTasksPlain: string,
  hideForces101AndPoint2: boolean,
): string {
  const isFr = lang === "fr";
  let plain = getPortalInactiveNotice(lang, false, ctx.i18n) + `${tCompliant(ctx, "compliantEmail.std.greeting", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.std.thanks", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.std.requiredPrefix", lang)}${tCompliant(ctx, "compliantEmail.std.requiredHighlight", lang)}${tCompliant(ctx, "compliantEmail.std.requiredSuffix", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.std.step1Title", lang)}\n`;

  if (!hideForces101AndPoint2) {
    plain += `•\t${tCompliant(ctx, "compliantEmail.std.step1Forces101Prefix", lang)}${tCompliant(ctx, "compliantEmail.std.step1Forces101Link", lang)} (${getForces101VideoUrl(!isFr)})\n`;
  }
  if (dossierJobs.length > 0) {
    const jobLinks = dossierJobs.map((j: any) => ctx.getPforJobLinkMarkup(j.id, isFr, false)).join(", ");
    plain += `•\t${tCompliant(ctx, "compliantEmail.std.step1JobWithLinksPrefix", lang)}${jobLinks}\n`;
  } else {
    plain += `•\t${tCompliant(ctx, "compliantEmail.std.step1JobNoLinksPrefix", lang)}${tCompliant(ctx, "compliantEmail.std.step1CareersLink", lang)} (${getForcesCareersUrl(!isFr)})\n`;
  }
  plain += `•\t${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingPrefix", lang)}${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingLink", lang)}${tCompliant(ctx, "compliantEmail.std.step1BasicTrainingSuffix", lang)} (${getBasicTrainingUrl(!isFr)})\n\n`;

  if (!hideForces101AndPoint2) {
    // @temporary-portal-offline
    if (isQuebecRecruiterOfflineMode(ctx)) {
      plain += `${tCompliant(ctx, "compliantEmail.std.step2OfflineQuebec", lang)}\n\n`;
    } else {
      const step2Lead = isFr
        ? tCompliant(ctx, "compliantEmail.std.step2Bold", lang)
        : tCompliant(ctx, "compliantEmail.std.step2BoldPlain", lang);
      // @temporary-portal-offline
      const portalLinkPlain = PORTAL_OFFLINE_MODE
        ? ""
        : ` ${tCompliant(ctx, "compliantEmail.std.step2PortalLink", lang)} (${PORTAL_CANDIDATE_URL})`;
      plain += `${step2Lead}${portalLinkPlain} ${tCompliant(ctx, "compliantEmail.std.step2Highlight", lang)}\n\n`;
    }
    plain += `${tCompliant(ctx, "compliantEmail.std.step2ConsultationDesc", lang)}\n\n`;
  }

  if (nonMandatoryTasksPlain) {
    plain += `${nonMandatoryTasksPlain}\n\n`;
  }

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx) && doesCompliantTasksRequestDocs(ctx)) {
    plain += getQuebecDocsEmailNotice(lang, false, ctx.i18n);
  }

  plain += `${tCompliant(ctx, "compliantEmail.std.closing30Days", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.std.closingThanks", lang)}\n\n`;
  plain += isFr ? ctx.getSignatureFr() : ctx.getSignatureEn();

  return plain;
}

export function getCompliantEmailHtml(this: any): string {
  const hideForces101AndPoint2 = isPasHqBorden(this);
  const nonMandatoryTasksHtmlFr = this.getCompliantNonMandatoryTasksHtml("fr");
  const nonMandatoryTasksHtmlEn = this.getCompliantNonMandatoryTasksHtml("en");
  const dossierJobs = this.getDossierJobObjects().filter((j: any) => j.id !== "00003");

  const frHtml = buildStandardEmailBlockHtml(this, "fr", dossierJobs, nonMandatoryTasksHtmlFr, hideForces101AndPoint2);
  const enHtml = buildStandardEmailBlockHtml(this, "en", dossierJobs, nonMandatoryTasksHtmlEn, hideForces101AndPoint2);
  return wrapBilingualCompliantEmail(this, frHtml, enHtml, true, false);
}

export function getCompliantEmailPlain(this: any): string {
  const hideForces101AndPoint2 = isPasHqBorden(this);
  const nonMandatoryTasksFr = this.getCompliantNonMandatoryTasksPlain("fr");
  const nonMandatoryTasksEn = this.getCompliantNonMandatoryTasksPlain("en");
  const dossierJobs = this.getDossierJobObjects().filter((j: any) => j.id !== "00003");

  const frPlain = buildStandardEmailBlockPlain(this, "fr", dossierJobs, nonMandatoryTasksFr, hideForces101AndPoint2);
  const enPlain = buildStandardEmailBlockPlain(this, "en", dossierJobs, nonMandatoryTasksEn, hideForces101AndPoint2);
  return wrapBilingualCompliantEmail(this, frPlain, enPlain, false, false);
}
