import { getPortalInactiveNotice } from "../../components/shared/email-blocks.helper";
import {
  PORTAL_CMC_ADMISSIONS_URL,
  CMC_DEPOSIT_CONFIRMATION_URL,
} from "../../data/app-links.data";
import { AppLang } from "../../i18n";
import {
  tCompliant,
  wrapBilingualCompliantEmail,
} from "./compliant-email-shared.helper";
import {
  getQuebecDocsEmailNotice,
  isQuebecRecruiterOfflineMode,
} from "../../helpers/portal-offline-email.helper";

function buildPforLienPaBlockHtml(ctx: any, lang: AppLang): string {
  const isFr = lang === "fr";
  let html = getPortalInactiveNotice(lang, true, ctx.i18n) + `<p>${tCompliant(ctx, "compliantEmail.lienPa.greeting", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.p1", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.p2Before", lang)}<span style="background-color: #FFFF00;">${tCompliant(ctx, "compliantEmail.lienPa.p2Must", lang)}</span>${tCompliant(ctx, "compliantEmail.lienPa.p2After", lang)}</p>`;
  html += `<p><strong>${tCompliant(ctx, "compliantEmail.lienPa.howToTitle", lang)}</strong></p>`;

  html += `<ol style="list-style-type: decimal; padding-left: 20px; margin-top: 10px; margin-bottom: 10px;">`;
  html += `  <li style="margin-bottom: 10px;">${tCompliant(ctx, "compliantEmail.lienPa.step1Intro", lang)}<br><a href="${PORTAL_CMC_ADMISSIONS_URL}" target="_blank" style="color: #4f46e5; text-decoration: underline; background-color: #FFFF00;">${tCompliant(ctx, "compliantEmail.lienPa.step1Link", lang)}</a><br><br><strong>${tCompliant(ctx, "compliantEmail.lienPa.step1NoteLabel", lang)}</strong>${tCompliant(ctx, "compliantEmail.lienPa.step1NoteText", lang)}</li>`;
  html += `  <li style="margin-bottom: 10px;">${tCompliant(ctx, "compliantEmail.lienPa.step2", lang)}</li>`;
  html += `  <li style="margin-bottom: 10px;">${tCompliant(ctx, "compliantEmail.lienPa.step3", lang)}</li>`;
  html += `  <li style="margin-bottom: 10px;"><span style="background-color: #FFFF00;">${tCompliant(ctx, "compliantEmail.lienPa.step4Before", lang)}<a href="${CMC_DEPOSIT_CONFIRMATION_URL}" target="_blank" style="color: #4f46e5; text-decoration: underline;">${tCompliant(ctx, "compliantEmail.lienPa.step4Link", lang)}</a>${tCompliant(ctx, "compliantEmail.lienPa.step4After", lang)}</span></li>`;
  html += `</ol>`;

  html += `<p><strong>${tCompliant(ctx, "compliantEmail.lienPa.foreignNotice", lang)}</strong></p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.p3", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.p4", lang)}</p>`;
  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx)) {
    html += getQuebecDocsEmailNotice(lang, true, ctx.i18n);
  }
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.questionsPrefix", lang)}<a href="mailto:PFOR_CRFC_Quebec@Forces.gc.ca" style="color: #4f46e5; text-decoration: underline;">PFOR_CRFC_Quebec@Forces.gc.ca</a>${tCompliant(ctx, "compliantEmail.lienPa.questionsSuffix", lang)}</p>`;
  html += `<p>${tCompliant(ctx, "compliantEmail.lienPa.closingThanks", lang)}</p>`;
  html += `<p>${isFr ? ctx.getHtmlSignatureFr() : ctx.getHtmlSignatureEn()}</p>`;

  return html;
}

function buildPforLienPaBlockPlain(ctx: any, lang: AppLang): string {
  const isFr = lang === "fr";
  const mustPlain = isFr
    ? "OBLIGATOIREMENT"
    : tCompliant(ctx, "compliantEmail.lienPa.p2MustPlain", lang);

  let plain = getPortalInactiveNotice(lang, false, ctx.i18n) + `${tCompliant(ctx, "compliantEmail.lienPa.greeting", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.p1", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.p2Before", lang)}${mustPlain}${tCompliant(ctx, "compliantEmail.lienPa.p2After", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.howToTitle", lang)}\n\n`;
  plain += `1. ${tCompliant(ctx, "compliantEmail.lienPa.step1Intro", lang)}\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.step1Link", lang)} (${PORTAL_CMC_ADMISSIONS_URL})\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.step1NoteLabel", lang)}${tCompliant(ctx, "compliantEmail.lienPa.step1NoteText", lang)}\n\n`;
  plain += `2. ${tCompliant(ctx, "compliantEmail.lienPa.step2", lang)}\n\n`;
  plain += `3. ${tCompliant(ctx, "compliantEmail.lienPa.step3", lang)}\n\n`;
  plain += `4. ${tCompliant(ctx, "compliantEmail.lienPa.step4Before", lang)}${tCompliant(ctx, "compliantEmail.lienPa.step4Link", lang)}${tCompliant(ctx, "compliantEmail.lienPa.step4After", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.foreignNotice", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.p3", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.p4", lang)}\n\n`;
  // @temporary-portal-offline
  if (isQuebecRecruiterOfflineMode(ctx)) {
    plain += getQuebecDocsEmailNotice(lang, false, ctx.i18n);
  }
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.questionsPrefix", lang)}PFOR_CRFC_Quebec@Forces.gc.ca${tCompliant(ctx, "compliantEmail.lienPa.questionsSuffix", lang)}\n\n`;
  plain += `${tCompliant(ctx, "compliantEmail.lienPa.closingThanks", lang)}\n\n`;
  plain += isFr ? ctx.getSignatureFr() : ctx.getSignatureEn();

  return plain;
}

export function getCompliantPforLienPaEmailHtml(this: any): string {
  const frHtml = buildPforLienPaBlockHtml(this, "fr");
  const enHtml = buildPforLienPaBlockHtml(this, "en");
  return wrapBilingualCompliantEmail(this, frHtml, enHtml, true, true);
}

export function getCompliantPforLienPaEmailPlain(this: any): string {
  const frPlain = buildPforLienPaBlockPlain(this, "fr");
  const enPlain = buildPforLienPaBlockPlain(this, "en");
  return wrapBilingualCompliantEmail(this, frPlain, enPlain, false, true);
}
