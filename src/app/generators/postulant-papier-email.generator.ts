import { AppLang } from '../i18n';
import {
  EMAILS_POSTULANT_PAPIER_FR,
  EMAILS_POSTULANT_PAPIER_EN,
} from '../i18n/dictionaries/emails-postulant-papier.dict';

// @temporary-portal-offline
const QDROGUE_EMAIL = 'info.qgquebec@forces.gc.ca';
const QDROGUE_URL_FR = 'https://simontheriault8-cyber.github.io/Documents/NPD%20Questionnaire_FR.pdf';
const QDROGUE_URL_EN = 'https://simontheriault8-cyber.github.io/Documents/NPD%20Questionnaire-3-3-3-14-ref-c-eng.pdf';
const SEAF_QUALTRICS_URL = 'https://dmpra.qualtrics.com/jfe/form/SV_6RPFrRUCCqlO8qq';

function resolveText(ctx: any, key: string, lang: AppLang): string {
  if (ctx?.i18n?.tLang) {
    const val = ctx.i18n.tLang(key, lang);
    if (val && val !== key) return val;
  }
  const dict = lang === 'en' ? EMAILS_POSTULANT_PAPIER_EN : EMAILS_POSTULANT_PAPIER_FR;
  return dict[key] || EMAILS_POSTULANT_PAPIER_FR[key] || key;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMatricule(ctx: any): string {
  return typeof ctx?.postulantPapierMatricule === 'function'
    ? (ctx.postulantPapierMatricule() || '').trim()
    : '';
}

function buildSectionPlain(ctx: any, lang: AppLang, includeQdrogue: boolean, matricule: string): string {
  const t = (key: string) => resolveText(ctx, key, lang);
  const introKey = includeQdrogue ? 'postulantPapier.introTwoTasks' : 'postulantPapier.introOneTask';
  const qdUrl = lang === 'en' ? QDROGUE_URL_EN : QDROGUE_URL_FR;

  const lines: string[] = [
    t('postulantPapier.greeting'),
    '',
    t('postulantPapier.thankYouInterest'),
    t('postulantPapier.portalOutage'),
    '',
    t(introKey),
    '',
  ];

  if (includeQdrogue) {
    lines.push(
      `1.\t${t('postulantPapier.task1Prefix')} (${QDROGUE_EMAIL}).\n\t${t('postulantPapier.task1LinkPrefix')} ${qdUrl}`,
      '',
    );
  }

  const seafNum = includeQdrogue ? '2' : '1';
  const matriculeSuffix = matricule ? ` ${matricule}` : '';
  lines.push(
    `${seafNum}.\t${t('postulantPapier.task2Text')}${matriculeSuffix}\n\t${SEAF_QUALTRICS_URL}`,
    '',
    t('postulantPapier.closing'),
  );

  return lines.join('\n');
}

function buildSectionHtml(ctx: any, lang: AppLang, includeQdrogue: boolean, matricule: string): string {
  const t = (key: string) => resolveText(ctx, key, lang);
  const introKey = includeQdrogue ? 'postulantPapier.introTwoTasks' : 'postulantPapier.introOneTask';
  const qdUrl = lang === 'en' ? QDROGUE_URL_EN : QDROGUE_URL_FR;

  const pStyle = 'margin-top: 0cm; margin-bottom: 12.0pt; line-height: normal; font-family: Calibri, sans-serif; font-size: 11.0pt; color: #000000;';
  const linkStyle = 'color: #2563eb; text-decoration: underline;';

  let html = '';
  html += `<p style="${pStyle}">${t('postulantPapier.greeting')}</p>`;
  html += `<p style="${pStyle}">${t('postulantPapier.thankYouInterest')}<br>${t('postulantPapier.portalOutage')}</p>`;
  html += `<p style="${pStyle}">${t(introKey)}</p>`;
  html += `<ol style="margin-top: 0; margin-bottom: 12.0pt; padding-left: 22px; font-family: Calibri, sans-serif; font-size: 11.0pt; color: #000000;">`;

  if (includeQdrogue) {
    html += `<li style="margin-bottom: 10px;">${t('postulantPapier.task1Prefix')} (<a href="mailto:${QDROGUE_EMAIL}" style="${linkStyle}">${QDROGUE_EMAIL}</a>).<br>${t('postulantPapier.task1LinkPrefix')} <a href="${qdUrl}" target="_blank" style="${linkStyle}">${t('postulantPapier.task1LinkTitle')}</a></li>`;
  }

  const matriculeHtml = matricule ? ` <strong>${escapeHtml(matricule)}</strong>` : '';
  html += `<li style="margin-bottom: 10px;">${t('postulantPapier.task2Text')}${matriculeHtml}<br><a href="${SEAF_QUALTRICS_URL}" target="_blank" style="${linkStyle}">${SEAF_QUALTRICS_URL}</a></li>`;
  html += `</ol>`;
  html += `<p style="${pStyle}">${t('postulantPapier.closing')}</p>`;

  return html;
}

// @temporary-portal-offline
export function getPostulantPapierEmailPlain(this: any): string {
  const isEn = this.i18n?.isEn ? this.i18n.isEn() : (this.i18n?.lang?.() === 'en');
  const includeQdrogue = typeof this.postulantPapierIncludeQdrogue === 'function' ? this.postulantPapierIncludeQdrogue() : false;
  const matricule = getMatricule(this);

  const frBody = buildSectionPlain(this, 'fr', includeQdrogue, matricule);
  const enBody = buildSectionPlain(this, 'en', includeQdrogue, matricule);
  const sigFr = this.getSignatureFr();
  const sigEn = this.getSignatureEn();

  if (isEn) {
    return `Un message en français suivra.\n\n${enBody}\n\n${sigEn}\n\n______________________________________________________________________________\n\n${frBody}\n\n${sigFr}`;
  }

  return `English message will follow.\n\n${frBody}\n\n${sigFr}\n\n______________________________________________________________________________\n\n${enBody}\n\n${sigEn}`;
}

// @temporary-portal-offline
export function getPostulantPapierEmailHtml(this: any): string {
  const isEn = this.i18n?.isEn ? this.i18n.isEn() : (this.i18n?.lang?.() === 'en');
  const includeQdrogue = typeof this.postulantPapierIncludeQdrogue === 'function' ? this.postulantPapierIncludeQdrogue() : false;
  const matricule = getMatricule(this);

  const frBody = buildSectionHtml(this, 'fr', includeQdrogue, matricule);
  const enBody = buildSectionHtml(this, 'en', includeQdrogue, matricule);
  const sigFr = this.getHtmlSignatureFr();
  const sigEn = this.getHtmlSignatureEn();

  const pStyle = 'margin-top: 0cm; margin-bottom: 12.0pt; line-height: normal; font-family: Calibri, sans-serif; font-size: 11.0pt; color: #000000;';

  let html = `<div style="font-family: Calibri, sans-serif; font-size: 11pt; color: #000;">`;
  if (isEn) {
    html += `<p style="${pStyle}"><span style="background-color: yellow;">Un message en français suivra.</span></p>`;
    html += enBody;
    html += `<p style="${pStyle}">${sigEn}</p>`;
    html += `<br><hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;"><br>`;
    html += frBody;
    html += `<p style="${pStyle}">${sigFr}</p>`;
  } else {
    html += `<p style="${pStyle}"><span style="background-color: yellow;">English message will follow.</span></p>`;
    html += frBody;
    html += `<p style="${pStyle}">${sigFr}</p>`;
    html += `<br><hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;"><br>`;
    html += enBody;
    html += `<p style="${pStyle}">${sigEn}</p>`;
  }
  html += `</div>`;
  return html;
}
