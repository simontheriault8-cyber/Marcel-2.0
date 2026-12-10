import { Task, DocumentItem, RejectionReason } from "../../../services/recruitment-data.service";
import { JOB_URLS } from "../../data/job-urls.data";
import { getForcesCareersUrl } from "../../data/app-links.data";
import { getDocumentRejectionInstructions, formatGroupedRejectionLabels, getTaskNotCompletedInstructions } from "../../helpers/rejection-instruction.helper";
import { doesTaskListRequestDocuments } from "../../helpers/portal-offline-email.helper";
import { AppLang, EMAILS_COMPLIANT_FR, EMAILS_COMPLIANT_EN } from "../../i18n";

export function isPasHqBorden(ctx: any): boolean {
  return (
    ctx?.aorService?.selectedAor?.() === "hq-borden" &&
    ctx?.selectedHqBordenRole?.() === "pas"
  );
}

export function isCtxEn(ctx: any): boolean {
  return ctx?.i18n?.isEn ? ctx.i18n.isEn() : (ctx?.i18n?.lang?.() === "en");
}

export function tCompliant(ctx: any, key: string, lang: AppLang): string {
  if (ctx?.i18n?.tLang) {
    return ctx.i18n.tLang(key, lang);
  }
  const dict = lang === "en" ? EMAILS_COMPLIANT_EN : EMAILS_COMPLIANT_FR;
  return dict[key] ?? EMAILS_COMPLIANT_FR[key] ?? key;
}

export function wrapBilingualCompliantEmail(
  ctx: any,
  frBody: string,
  enBody: string,
  isHtml: boolean,
  highlightBanner: boolean = false,
): string {
  const isEn = isCtxEn(ctx);
  if (isHtml) {
    const bannerText = isEn ? "Un message en français suivra." : "English message will follow.";
    const banner = highlightBanner
      ? `<p><span style="background-color: #FFFF00; font-weight: bold;">${bannerText}</span></p>`
      : `<p><strong>${bannerText}</strong></p>`;
    const first = isEn ? enBody : frBody;
    const second = isEn ? frBody : enBody;
    return `<div style="font-family: Calibri, sans-serif; font-size: 11pt; color: #000;">${banner}${first}<br><hr style="border: 0; border-top: 1px solid #ccc; margin: 20px 0;"><br>${second}</div>`;
  }

  const banner = isEn ? "Un message en français suivra.\n\n" : "English message will follow.\n\n";
  const sep = "\n\n______________________________________________________________________________\n\n";
  const first = isEn ? enBody : frBody;
  const second = isEn ? frBody : enBody;
  return `${banner}${first}${sep}${second}`;
}

export function cleanInstructionForText(this: any, instruction: string, indent: string = "        "): string {
  if (!instruction) return "";
  let clean = instruction.replace(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_match, url, text) => {
    const trimmedText = text.trim();
    if (trimmedText === url.trim() || trimmedText === url.replace(/^https?:\/\//, "")) {
      return url;
    }
    return `${trimmedText} (${url})`;
  });
  clean = clean.replace(/<[^>]+>/g, "");
  return clean.replace(/\n/g, `\n${indent}`);
}

function collectCompliantNonMandatoryTasks(ctx: any) {
  const structure = ctx.getStructuredRejections();
  if (structure.size === 0) return [];

  const relevantTasks: { task: Task; items: { doc: DocumentItem; reason: RejectionReason }[]; notCompleted: boolean }[] = [];

  for (const [task, items] of structure.entries()) {
    const isIdentity = task.nameFr.startsWith("Pièce d'identité avec photo");
    const isMandatory = ctx.isRecruiterMandatoryTask(task);

    if (isIdentity) {
      const selfieItems = items.filter((i: any) => i.doc.nameFr.toLowerCase().includes("selfie"));
      if (selfieItems.length > 0) {
        relevantTasks.push({ task, items: selfieItems, notCompleted: false });
      }
    } else if (!isMandatory) {
      const notCompleted = ctx.taskNotCompletedKeys().has(task.nameFr);
      if (items.length > 0 || notCompleted) {
        relevantTasks.push({ task, items, notCompleted });
      }
    }
  }
  return relevantTasks;
}

// @temporary-portal-offline
export function doesCompliantTasksRequestDocs(ctx: any): boolean {
  const relevantTasks = collectCompliantNonMandatoryTasks(ctx);
  return doesTaskListRequestDocuments(relevantTasks);
}

function resolveDocRejectionLabel(ctx: any, task: Task, item: { doc: DocumentItem; reason: RejectionReason }, lang: AppLang): string {
  if (lang === "fr") {
    if (task.nameFr.includes("Documents Supplémentaires")) {
      return ctx.getDisplayLabelForAdditionalDoc(item.doc, item.reason);
    }
    return item.reason.labelFr;
  }
  if (task.nameFr.includes("Documents Supplémentaires")) {
    const dossierJobs = ctx.getDossierJobObjects();
    const matchingJobs = dossierJobs.filter((j: any) => ctx.isAdditionalDocRequiredForJob(item.doc.nameFr, j.id));
    if (matchingJobs.length > 0) {
      const texts = matchingJobs.map((j: any) => ctx.getJobSpecificDocText(j.id, item.doc.nameFr, false));
      return Array.from(new Set(texts)).join(" — ");
    }
    return item.reason.labelEn || item.reason.labelFr;
  }
  return item.reason.labelEn || item.reason.labelFr;
}

export function getCompliantNonMandatoryTasksPlain(this: any, lang: "fr" | "en" = "fr"): string {
  const relevantTasks = collectCompliantNonMandatoryTasks(this);
  if (relevantTasks.length === 0) return "";

  let text = tCompliant(this, "compliantEmail.nonMandatoryIntro", lang);

  for (const { task, items, notCompleted } of relevantTasks) {
    const taskName = lang === "fr" ? task.nameFr : (task.nameEn || task.nameFr);
    text += `\n\n• ${taskName}`;
    if (notCompleted) {
      const notComp = getTaskNotCompletedInstructions(this, task, lang);
      text += `\n    ◦ ${notComp.headline}`;
      for (const instr of notComp.instructions) {
        text += `\n      → ${this.cleanInstructionForText(instr, "        ")}`;
      }
    }
    const groupedItems = new Map<DocumentItem, { doc: DocumentItem; reason: RejectionReason }[]>();
    for (const item of items) {
      if (!groupedItems.has(item.doc)) groupedItems.set(item.doc, []);
      groupedItems.get(item.doc)!.push(item);
    }
    for (const [doc, docItems] of groupedItems.entries()) {
      const labelsStr = formatGroupedRejectionLabels(doc, docItems, lang, (i) =>
        resolveDocRejectionLabel(this, task, i, lang),
      );
      const docName = lang === "fr" ? doc.nameFr : (doc.nameEn || doc.nameFr);
      text += `\n    ◦ ${docName} : ${labelsStr}`;

      for (const instr of getDocumentRejectionInstructions(this, docItems, lang)) {
        text += `\n      → ${this.cleanInstructionForText(instr, "        ")}`;
      }
      const uniqueLinks = new Set<string>();
      for (const item of docItems) {
        const link = lang === "fr" ? item.reason.linkFr : (item.reason.linkEn || item.reason.linkFr);
        if (link && !uniqueLinks.has(link)) {
          uniqueLinks.add(link);
          const cleanLink = link.replace(/<a\s+href="([^"]+)"[^>]*>([^<]+)<\/a>/g, "$2 ($1)");
          text += `\n      🔗 ${cleanLink}`;
        }
      }
    }
  }

  return text;
}

export function getCompliantNonMandatoryTasksHtml(this: any, lang: "fr" | "en" = "fr"): string {
  const relevantTasks = collectCompliantNonMandatoryTasks(this);
  if (relevantTasks.length === 0) return "";

  let html = `<p><strong>${tCompliant(this, "compliantEmail.nonMandatoryIntro", lang)}</strong></p>`;
  html += `<ul style="margin-top: 0; padding-left: 20px;">`;

  for (const { task, items, notCompleted } of relevantTasks) {
    const taskName = lang === "fr" ? task.nameFr : (task.nameEn || task.nameFr);
    html += `<li style="margin-bottom: 15px;"><span style="text-decoration: underline; font-weight: bold;">${taskName}</span>`;
    html += `<ul style="margin-top: 5px; list-style-type: circle; padding-left: 20px;">`;

    if (notCompleted) {
      const notComp = getTaskNotCompletedInstructions(this, task, lang);
      html += `<li style="margin-bottom: 10px;">`;
      html += `<span style="color: #FF0000; font-weight: bold;">${notComp.headline}</span>`;
      for (const instr of notComp.instructions) {
        html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
      }
      html += `</li>`;
    }

    const groupedItems = new Map<DocumentItem, { doc: DocumentItem; reason: RejectionReason }[]>();
    for (const item of items) {
      if (!groupedItems.has(item.doc)) groupedItems.set(item.doc, []);
      groupedItems.get(item.doc)!.push(item);
    }

    for (const [doc, docItems] of groupedItems.entries()) {
      const labelsStr = formatGroupedRejectionLabels(doc, docItems, lang, (i) =>
        resolveDocRejectionLabel(this, task, i, lang),
      );
      const docName = lang === "fr" ? doc.nameFr : (doc.nameEn || doc.nameFr);
      html += `<li style="margin-bottom: 10px;">`;
      html += `<span style="background-color: yellow; padding: 0 2px;"><strong>${docName} : <span style="color: #FF0000;">${labelsStr}</span></strong></span>`;

      for (const instr of getDocumentRejectionInstructions(this, docItems, lang, true)) {
        html += `<div style="margin-left: 20px; margin-top: 6px; margin-bottom: 8px; line-height: 1.5; color: #000000;">&rarr; ${instr.replace(/\n/g, "<br>")}</div>`;
      }
      const uniqueLinks = new Set<string>();
      for (const item of docItems) {
        const link = lang === "fr" ? item.reason.linkFr : (item.reason.linkEn || item.reason.linkFr);
        if (link && !uniqueLinks.has(link)) {
          uniqueLinks.add(link);
          html += `<div style="margin-left: 20px; margin-top: 4px; color: #000000;">&#128279; ${link}</div>`;
        }
      }
      html += `</li>`;
    }
    html += `</ul></li>`;
  }

  html += `</ul>`;
  return html;
}

export function getPforJobLinkMarkup(this: any, jobId: string, isFrench: boolean, isHtml: boolean): string {
  const job = this.jobService.getAllJobs().find((j: any) => j.id === jobId);
  const urlInfo = JOB_URLS[jobId];

  let titleText = jobId;
  if (job) {
    titleText = job.title;
    if (!isFrench && urlInfo) {
      let slug =
        urlInfo.en.split("/career/")[1] ||
        urlInfo.en.split(".ca/en/")[1] ||
        "";
      slug = slug
        .replace(/\//g, "")
        .replace(/\?slug=nep/, "")
        .replace(/-/g, " ");
      if (slug) {
        titleText = slug
          .split(" ")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");
      } else if (job.titleEn) {
        titleText = job.titleEn;
      }
    } else if (!isFrench && job.titleEn) {
      titleText = job.titleEn;
    }
  }

  if (urlInfo) {
    const url = isFrench ? urlInfo.fr : urlInfo.en;
    if (isHtml) {
      return `<a href="${url}" target="_blank" style="color: #4f46e5; text-decoration: underline; font-weight: 500;">${titleText}</a>`;
    }
    return `${titleText} (${url})`;
  }

  if (job) {
    const fallbackUrl = getForcesCareersUrl(!isFrench);
    if (isHtml) {
      return `<a href="${fallbackUrl}" target="_blank" style="color: #4f46e5; text-decoration: underline; font-weight: 500;">${titleText}</a>`;
    }
    return `${titleText} (${fallbackUrl})`;
  }

  return titleText;
}
