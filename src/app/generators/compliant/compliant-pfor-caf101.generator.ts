import { getPortalInactiveNotice } from "../../components/shared/email-blocks.helper";
import {
  PORTAL_CANDIDATE_URL,
  CMRSJ_FAQ_URL_FR,
  CMRSJ_FAQ_URL_EN,
  CMRSJ_YOUTUBE_URL,
  SPORTS_REMPARTS_URL,
  SPORTS_PALADINS_URL,
  getForces101VideoUrl,
  getForcesCareersUrl,
  getEligibleProgramsCmrUrl,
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

export function getPforCaf101HighDemandWarningHtml(this: any, lang: "fr" | "en"): string {
  const dossierJobs = this.getDossierJobObjects().filter(
    (j: any) => j.id !== "00003" && this.jobService.isJobInGestionDesAttentes(j.id),
  );
  if (dossierJobs.length === 0) return "";

  const isFr = lang === "fr";
  let html = `<p>${tCompliant(this, "compliantEmail.pforHd.intro", lang)}</p>`;
  html += `<ul style="margin-top: 5px; margin-bottom: 15px; list-style-type: disc; padding-left: 20px;">`;
  for (const j of dossierJobs) {
    const title = isFr ? j.title : (j.titleEn || j.title);
    html += `  <li style="margin-bottom: 5px;"><strong>${title} (${j.id})</strong></li>`;
  }
  html += `</ul>`;
  html += `<p>${tCompliant(this, "compliantEmail.pforHd.body", lang)}</p>`;
  html += `<p>${tCompliant(this, "compliantEmail.pforHd.optionsIntro", lang)}<br>`;
  html += `<a href="${getEligibleProgramsCmrUrl(!isFr)}" target="_blank" style="color: #4f46e5; text-decoration: underline; font-weight: 500;">${tCompliant(this, "compliantEmail.pforHd.linkText", lang)}</a></p>`;
  html += `<p style="margin-bottom: 20px;">${tCompliant(this, "compliantEmail.pforHd.closing", lang)}</p>`;
  return html;
}

export function getPforCaf101HighDemandWarningPlain(this: any, lang: "fr" | "en"): string {
  const dossierJobs = this.getDossierJobObjects().filter(
    (j: any) => j.id !== "00003" && this.jobService.isJobInGestionDesAttentes(j.id),
  );
  if (dossierJobs.length === 0) return "";

  const isFr = lang === "fr";
  let plain = `${tCompliant(this, "compliantEmail.pforHd.intro", lang)}\n`;
  for (const j of dossierJobs) {
    const title = isFr ? j.title : (j.titleEn || j.title);
    plain += `• ${title} (${j.id})\n`;
  }
  plain += `\n${tCompliant(this, "compliantEmail.pforHd.body", lang)}\n\n`;
  plain += `${tCompliant(this, "compliantEmail.pforHd.optionsIntro", lang)}\n`;
  plain += `${tCompliant(this, "compliantEmail.pforHd.linkText", lang)} (${getEligibleProgramsCmrUrl(!isFr)})\n\n`;
  plain += `${tCompliant(this, "compliantEmail.pforHd.closing", lang)}\n\n`;
  return plain;
}

function buildPforEmailBlockHtml(
  ctx: any,
  lang: AppLang,
  dossierJobs: any[],
  nonMandatoryTasksHtml: string,
  hideForces101: boolean,
): string {
  const isFr = lang === "fr";
  const linkStyle = 'style="color: #4f46e5; text-decoration: underline; font-weight: 500;"';
  const faqUrl = isFr ? CMRSJ_FAQ_URL_FR : CMRSJ_FAQ_URL_EN;
  const portalLinkKey = isFr ? "compliantEmail.std.step2PortalLink" : "compliantEmail.pfor.step2PortalLink";

  let html = getPortalInactiveNotice(lang, true, ctx.i18n) + `<p>${tCompliant(ctx, "compliantEmail.pfor.greeting", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.pfor.thanks", lang)}<br>`;
  html += `${tCompliant(ctx, "compliantEmail.std.requiredPrefix", lang)}<span style="background-color: #00FF00; font-weight: bold; padding: 0 4px;">${tCompliant(ctx, "compliantEmail.std.requiredHighlight", lang)}</span>${tCompliant(ctx, "compliantEmail.std.requiredSuffix", lang)}</p>`;

  html += `<p style="margin-bottom: 5px;"><strong>${tCompliant(ctx, "compliantEmail.pfor.step1Title", lang)}</strong></p>`;
  html += `<ul style="margin-top: 0; margin-bottom: 15px; list-style-type: disc; padding-left: 20px;">`;
  if (!hideForces101) {
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1Forces101Prefix", lang)}<a href="${getForces101VideoUrl(!isFr)}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step1Forces101Link", lang)}</a></li>`;
  }
  if (dossierJobs.length > 0) {
    const jobLinks = dossierJobs.map((j: any) => ctx.getPforJobLinkMarkup(j.id, isFr, true)).join(", ");
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1JobWithLinksPrefix", lang)}${jobLinks}</li>`;
  } else {
    html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.std.step1JobNoLinksPrefix", lang)}<a href="${getForcesCareersUrl(!isFr)}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.std.step1CareersLink", lang)}</a></li>`;
  }
  html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.pfor.faqPrefix", lang)}<a href="${faqUrl}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.pfor.faqLink", lang)}</a>${tCompliant(ctx, "compliantEmail.pfor.faqSuffix", lang)}</li>`;
  html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.pfor.youtubePrefix", lang)}<a href="${CMRSJ_YOUTUBE_URL}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.pfor.youtubeLink", lang)}</a>${tCompliant(ctx, "compliantEmail.pfor.youtubeSuffix", lang)}</li>`;
  html += `</ul>`;

  // @temporary-portal-offline
  if (PORTAL_OFFLINE_MODE) {
    html += `<p style="margin-bottom: 15px;"><strong>${tCompliant(ctx, "compliantEmail.pfor.step2Title", lang).replace(/\s*:$/, ".")}</strong></p>`;
  } else {
    html += `<p style="margin-bottom: 5px;"><strong>${tCompliant(ctx, "compliantEmail.pfor.step2Title", lang)}</strong></p>`;
    html += `<p style="margin-top: 0; margin-bottom: 15px;">${tCompliant(ctx, "compliantEmail.pfor.step2DescPrefix", lang)}<a href="${PORTAL_CANDIDATE_URL}" target="_blank" ${linkStyle}>${tCompliant(ctx, portalLinkKey, lang)}</a></p>`;
  }

  html += `<p style="margin-bottom: 5px;"><strong>${tCompliant(ctx, "compliantEmail.pfor.step3Title", lang)}</strong></p>`;
  html += `<ul style="margin-top: 0; margin-bottom: 15px; list-style-type: disc; padding-left: 20px;">`;
  html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.pfor.rempartsPrefix", lang)}<a href="${SPORTS_REMPARTS_URL}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.pfor.rempartsLink", lang)}</a></li>`;
  html += `  <li style="margin-bottom: 5px;">${tCompliant(ctx, "compliantEmail.pfor.paladinsPrefix", lang)}<a href="${SPORTS_PALADINS_URL}" target="_blank" ${linkStyle}>${tCompliant(ctx, "compliantEmail.pfor.paladinsLink", lang)}</a></li>`;
  html += `</ul>`;

  html += `<p>${tCompliant(ctx, "compliantEmail.pfor.athleteNote", lang)}</p>`;

  if (nonMandatoryTasksHtml) {
    html += nonMandatoryTasksHtml;
  }

  html += ctx.getPforCaf101HighDemandWarningHtml(lang);

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx) && doesCompliantTasksRequestDocs(ctx)) {
    html += getQuebecDocsEmailNotice(lang, true, ctx.i18n);
  }

  html += `<p>${tCompliant(ctx, "compliantEmail.pfor.closing30Days", lang)}</p>`;
  html += `<p>${isFr ? ctx.getHtmlSignatureFr() : ctx.getHtmlSignatureEn()}</p>`;

  return html;
}

function buildPforEmailBlockPlain(
  ctx: any,
  lang: AppLang,
  dossierJobs: any[],
  nonMandatoryTasksPlain: string,
  hideForces101: boolean,
): string {
  const isFr = lang === "fr";
  const faqUrl = isFr ? CMRSJ_FAQ_URL_FR : CMRSJ_FAQ_URL_EN;
  const portalLinkKey = isFr ? "compliantEmail.std.step2PortalLink" : "compliantEmail.pfor.step2PortalLink";
  const step1Indent = isFr ? "    " : "";

  let plain = getPortalInactiveNotice(lang, false, ctx.i18n) + `${tCompliant(ctx, "compliantEmail.pfor.greeting", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.pfor.thanks", lang)}\n`;
  plain += `${tCompliant(ctx, "compliantEmail.std.requiredPrefix", lang)}${tCompliant(ctx, "compliantEmail.std.requiredHighlight", lang)}${tCompliant(ctx, "compliantEmail.std.requiredSuffix", lang)}\n\n`;
  plain += `${step1Indent}${tCompliant(ctx, "compliantEmail.pfor.step1Title", lang)}\n`;

  if (!hideForces101) {
    plain += `• ${tCompliant(ctx, "compliantEmail.std.step1Forces101Prefix", lang)}${tCompliant(ctx, "compliantEmail.std.step1Forces101Link", lang)} (${getForces101VideoUrl(!isFr)})\n`;
  }
  if (dossierJobs.length > 0) {
    const jobLinks = dossierJobs.map((j: any) => ctx.getPforJobLinkMarkup(j.id, isFr, false)).join(", ");
    plain += `• ${tCompliant(ctx, "compliantEmail.std.step1JobWithLinksPrefix", lang)}${jobLinks}\n`;
  } else {
    plain += `• ${tCompliant(ctx, "compliantEmail.std.step1JobNoLinksPrefix", lang)}${tCompliant(ctx, "compliantEmail.std.step1CareersLink", lang)} (${getForcesCareersUrl(!isFr)})\n`;
  }
  plain += `• ${tCompliant(ctx, "compliantEmail.pfor.faqPrefix", lang)}${tCompliant(ctx, "compliantEmail.pfor.faqLink", lang)}${tCompliant(ctx, "compliantEmail.pfor.faqSuffix", lang)} (${faqUrl})\n`;
  plain += `• ${tCompliant(ctx, "compliantEmail.pfor.youtubePrefix", lang)}${tCompliant(ctx, "compliantEmail.pfor.youtubeLink", lang)}${tCompliant(ctx, "compliantEmail.pfor.youtubeSuffix", lang)} (${CMRSJ_YOUTUBE_URL})\n\n`;

  // @temporary-portal-offline
  if (PORTAL_OFFLINE_MODE) {
    plain += `${tCompliant(ctx, "compliantEmail.pfor.step2Title", lang).replace(/\s*:$/, ".")}\n\n`;
  } else {
    plain += `${tCompliant(ctx, "compliantEmail.pfor.step2Title", lang)}\n`;
    plain += `${tCompliant(ctx, "compliantEmail.pfor.step2DescPrefix", lang)}${tCompliant(ctx, portalLinkKey, lang)} (${PORTAL_CANDIDATE_URL})\n\n`;
  }

  plain += `${tCompliant(ctx, "compliantEmail.pfor.step3Title", lang)}\n`;
  plain += `• ${tCompliant(ctx, "compliantEmail.pfor.rempartsPrefix", lang)}${tCompliant(ctx, "compliantEmail.pfor.rempartsLink", lang)} (${SPORTS_REMPARTS_URL})\n`;
  plain += `• ${tCompliant(ctx, "compliantEmail.pfor.paladinsPrefix", lang)}${tCompliant(ctx, "compliantEmail.pfor.paladinsLink", lang)} (${SPORTS_PALADINS_URL})\n\n`;

  plain += `${tCompliant(ctx, "compliantEmail.pfor.athleteNote", lang)}\n\n`;

  if (nonMandatoryTasksPlain) {
    plain += `${nonMandatoryTasksPlain}\n\n`;
  }

  plain += ctx.getPforCaf101HighDemandWarningPlain(lang);

  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx) && doesCompliantTasksRequestDocs(ctx)) {
    plain += getQuebecDocsEmailNotice(lang, false, ctx.i18n);
  }

  plain += `${tCompliant(ctx, "compliantEmail.pfor.closing30Days", lang)}\n\n`;
  plain += isFr ? ctx.getSignatureFr() : ctx.getSignatureEn();

  return plain;
}

export function getCompliantPforEmailHtml(this: any): string {
  const hideForces101 = isPasHqBorden(this);
  const nonMandatoryTasksHtmlFr = this.getCompliantNonMandatoryTasksHtml("fr");
  const nonMandatoryTasksHtmlEn = this.getCompliantNonMandatoryTasksHtml("en");
  const dossierJobs = this.getDossierJobObjects().filter((j: any) => j.id !== "00003");

  const frHtml = buildPforEmailBlockHtml(this, "fr", dossierJobs, nonMandatoryTasksHtmlFr, hideForces101);
  const enHtml = buildPforEmailBlockHtml(this, "en", dossierJobs, nonMandatoryTasksHtmlEn, hideForces101);
  return wrapBilingualCompliantEmail(this, frHtml, enHtml, true, true);
}

export function getCompliantPforEmailPlain(this: any): string {
  const hideForces101 = isPasHqBorden(this);
  const nonMandatoryTasksFr = this.getCompliantNonMandatoryTasksPlain("fr");
  const nonMandatoryTasksEn = this.getCompliantNonMandatoryTasksPlain("en");
  const dossierJobs = this.getDossierJobObjects().filter((j: any) => j.id !== "00003");

  const frPlain = buildPforEmailBlockPlain(this, "fr", dossierJobs, nonMandatoryTasksFr, hideForces101);
  const enPlain = buildPforEmailBlockPlain(this, "en", dossierJobs, nonMandatoryTasksEn, hideForces101);
  return wrapBilingualCompliantEmail(this, frPlain, enPlain, false, true);
}
